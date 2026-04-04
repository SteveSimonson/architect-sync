import { DropboxClient } from "./dropbox";
import { GHLClient } from "./ghl";
import prisma from "./prisma";
import { DropboxFile, DashboardStats } from "@/types";

// File type detection
function getFileType(fileName: string): string {
  const ext = fileName.split(".").pop()?.toLowerCase() || "";
  const imageExts = ["jpg", "jpeg", "png", "gif", "webp", "svg", "bmp"];
  const videoExts = ["mp4", "mov", "avi", "mkv", "webm", "m4v"];
  const docExts = ["pdf", "doc", "docx", "txt", "csv", "xlsx"];

  if (imageExts.includes(ext)) return "image";
  if (videoExts.includes(ext)) return "video";
  if (docExts.includes(ext)) return "document";
  return "other";
}

// Determine GHL destination based on type mappings
async function getDestination(
  fileType: string,
  integrationId: string
): Promise<string | null> {
  const mappings = await prisma.typeMapping.findMany({
    where: { integrationId },
  });

  for (const mapping of mappings) {
    const sourceType = mapping.sourceType.toLowerCase();
    if (sourceType.includes(fileType) || sourceType.includes("all")) {
      return mapping.destination;
    }
  }

  return null;
}

// Check if file was already synced
async function isAlreadySynced(
  filePath: string,
  integrationId: string
): Promise<boolean> {
  const existing = await prisma.syncLog.findFirst({
    where: {
      filePath,
      integrationId,
      status: "synced",
    },
  });
  return !!existing;
}

export async function runSync(integrationId: string): Promise<{
  synced: number;
  failed: number;
  skipped: number;
}> {
  const results = { synced: 0, failed: 0, skipped: 0 };

  // Get integration config
  const integration = await prisma.integration.findUnique({
    where: { id: integrationId },
    include: { typeMappings: true, campaignMappings: true },
  });

  if (!integration || !integration.isActive) {
    throw new Error("Integration not found or inactive");
  }

  if (!integration.dropboxToken) {
    throw new Error("Dropbox not authenticated");
  }

  // Initialize clients
  const dropbox = new DropboxClient({
    accessToken: integration.dropboxToken,
    refreshToken: integration.dropboxRefresh || undefined,
  });

  const ghl = new GHLClient({
    apiKey: integration.ghlApiKey,
    locationId: integration.ghlSubAccountId,
  });

  // Get or create sync state
  let syncState = await prisma.syncState.findFirst();
  if (!syncState) {
    syncState = await prisma.syncState.create({
      data: { filesTotal: 0 },
    });
  }

  // Mark sync as running
  await prisma.syncState.update({
    where: { id: syncState.id },
    data: { isRunning: true },
  });

  try {
    // Get files from Dropbox
    let fileList;
    if (syncState.cursor) {
      // Get only changes since last sync
      fileList = await dropbox.getLatestChanges(syncState.cursor);
    } else {
      // First sync - get all files
      fileList = await dropbox.listFolder(integration.dropboxFolder);
    }

    const allFiles: DropboxFile[] = [...fileList.entries];

    // Handle pagination
    while (fileList.hasMore) {
      fileList = await dropbox.listFolderContinue(fileList.cursor);
      allFiles.push(...fileList.entries);
    }

    // Process each file
    for (const file of allFiles) {
      if (file.isFolder) continue;

      try {
        // Check if already synced
        if (await isAlreadySynced(file.path, integrationId)) {
          results.skipped++;
          continue;
        }

        const fileType = getFileType(file.name);
        const destination = await getDestination(fileType, integrationId);

        if (!destination) {
          results.skipped++;
          continue;
        }

        // Get temporary download link from Dropbox
        const downloadLink = await dropbox.getTemporaryLink(file.path);

        // Upload to GHL based on destination type
        let ghlPostId: string | undefined;

        if (destination.toLowerCase().includes("social post")) {
          // Get social accounts
          const accounts = await ghl.getSocialAccounts();
          if (accounts.length > 0) {
            const result = await ghl.syncFileToSocialPost(
              downloadLink,
              file.name,
              accounts.map((a) => a.id)
            );
            ghlPostId = result.postId;
          }
        } else {
          // Upload to media library
          const result = await ghl.syncFileToMediaLibrary(
            downloadLink,
            file.name
          );
          ghlPostId = result.id;
        }

        // Log successful sync
        await prisma.syncLog.create({
          data: {
            fileName: file.name,
            filePath: file.path,
            fileType,
            sourceFolder: integration.dropboxFolder,
            destination,
            status: "synced",
            ghlPostId,
            integrationId,
          },
        });

        results.synced++;
      } catch (fileError) {
        console.error(`Failed to sync file ${file.name}:`, fileError);

        // Log failed sync
        await prisma.syncLog.create({
          data: {
            fileName: file.name,
            filePath: file.path,
            fileType: getFileType(file.name),
            sourceFolder: integration.dropboxFolder,
            destination: "unknown",
            status: "failed",
            integrationId,
          },
        });

        results.failed++;
      }
    }

    // Update sync state
    await prisma.syncState.update({
      where: { id: syncState.id },
      data: {
        cursor: fileList.cursor,
        lastSyncAt: new Date(),
        filesTotal: { increment: results.synced },
        isRunning: false,
      },
    });
  } catch (error) {
    // Mark sync as not running on error
    await prisma.syncState.update({
      where: { id: syncState.id },
      data: { isRunning: false },
    });
    throw error;
  }

  return results;
}

// Get dashboard statistics
export async function getDashboardStats(): Promise<DashboardStats> {
  const syncState = await prisma.syncState.findFirst();
  const oneWeekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
  const twoWeeksAgo = new Date(Date.now() - 14 * 24 * 60 * 60 * 1000);

  const thisWeekCount = await prisma.syncLog.count({
    where: { syncedAt: { gte: oneWeekAgo }, status: "synced" },
  });

  const lastWeekCount = await prisma.syncLog.count({
    where: {
      syncedAt: { gte: twoWeeksAgo, lt: oneWeekAgo },
      status: "synced",
    },
  });

  const changePercent =
    lastWeekCount > 0
      ? Math.round(((thisWeekCount - lastWeekCount) / lastWeekCount) * 100)
      : 0;

  const lastSyncMinutes = syncState?.lastSyncAt
    ? Math.round((Date.now() - syncState.lastSyncAt.getTime()) / 60000)
    : null;

  return {
    systemStatus: syncState?.isRunning ? "operational" : "operational",
    filesSynced: thisWeekCount,
    filesSyncedChange: changePercent,
    lastSyncMinutes: lastSyncMinutes || 0,
    syncProgress: syncState?.isRunning ? 50 : 100,
  };
}

// Get recent activity
export async function getRecentActivity(limit: number = 10) {
  return prisma.syncLog.findMany({
    orderBy: { syncedAt: "desc" },
    take: limit,
    include: { integration: true },
  });
}
