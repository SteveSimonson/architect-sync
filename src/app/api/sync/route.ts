import { NextRequest, NextResponse } from "next/server";
import { runSync, getDashboardStats } from "@/lib/sync-engine";
import prisma from "@/lib/prisma";

// GET: Get sync status and dashboard stats
export async function GET() {
  try {
    const stats = await getDashboardStats();
    const syncState = await prisma.syncState.findFirst();

    return NextResponse.json({
      ...stats,
      isRunning: syncState?.isRunning || false,
      lastSyncAt: syncState?.lastSyncAt || null,
      cursor: syncState?.cursor || null,
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to get sync status" },
      { status: 500 }
    );
  }
}

// POST: Trigger a sync
export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}));
    const integrationId = body.integrationId;

    if (!integrationId) {
      // Find the first active integration
      const integration = await prisma.integration.findFirst({
        where: { isActive: true },
      });
      if (!integration) {
        return NextResponse.json(
          { error: "No active integration found" },
          { status: 404 }
        );
      }

      const results = await runSync(integration.id);
      return NextResponse.json({ success: true, results });
    }

    const results = await runSync(integrationId);
    return NextResponse.json({ success: true, results });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Sync failed" },
      { status: 500 }
    );
  }
}
