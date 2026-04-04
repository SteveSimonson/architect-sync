import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// GET: Get current integration settings
export async function GET() {
  try {
    const integration = await prisma.integration.findFirst({
      include: {
        typeMappings: true,
        campaignMappings: true,
      },
      orderBy: { createdAt: "desc" },
    });

    if (!integration) {
      return NextResponse.json({ integration: null });
    }

    // Mask the API key for security
    return NextResponse.json({
      integration: {
        ...integration,
        ghlApiKey: integration.ghlApiKey
          ? `${"*".repeat(Math.max(0, integration.ghlApiKey.length - 4))}${integration.ghlApiKey.slice(-4)}`
          : "",
        dropboxToken: integration.dropboxToken ? "connected" : null,
      },
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to get settings" },
      { status: 500 }
    );
  }
}

// POST: Create new integration
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const integration = await prisma.integration.create({
      data: {
        name: body.name || "Default Integration",
        dropboxFolder: body.dropboxFolder || "/SocialMediaPosts",
        dropboxAccount: body.dropboxAccount || "",
        ghlApiKey: body.ghlApiKey || "",
        ghlSubAccountId: body.ghlSubAccountId || "",
        ghlSubAccountName: body.ghlSubAccountName || "",
        syncFrequency: body.syncFrequency || 15,
        typeMappings: {
          create: body.typeMappings || [
            { sourceType: "Image Folder", destination: "GHL Social Post" },
            { sourceType: "Video Assets", destination: "Media Library" },
          ],
        },
        campaignMappings: {
          create: body.campaignMappings || [],
        },
      },
      include: {
        typeMappings: true,
        campaignMappings: true,
      },
    });

    return NextResponse.json({ integration }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to create integration" },
      { status: 500 }
    );
  }
}

// PUT: Update existing integration
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body.id) {
      return NextResponse.json(
        { error: "Integration ID required" },
        { status: 400 }
      );
    }

    // Update main integration fields
    const updateData: any = {};
    if (body.name !== undefined) updateData.name = body.name;
    if (body.dropboxFolder !== undefined) updateData.dropboxFolder = body.dropboxFolder;
    if (body.dropboxAccount !== undefined) updateData.dropboxAccount = body.dropboxAccount;
    if (body.ghlApiKey !== undefined) updateData.ghlApiKey = body.ghlApiKey;
    if (body.ghlSubAccountId !== undefined) updateData.ghlSubAccountId = body.ghlSubAccountId;
    if (body.ghlSubAccountName !== undefined) updateData.ghlSubAccountName = body.ghlSubAccountName;
    if (body.syncFrequency !== undefined) updateData.syncFrequency = body.syncFrequency;
    if (body.isActive !== undefined) updateData.isActive = body.isActive;

    const integration = await prisma.integration.update({
      where: { id: body.id },
      data: updateData,
      include: {
        typeMappings: true,
        campaignMappings: true,
      },
    });

    return NextResponse.json({ integration });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to update integration" },
      { status: 500 }
    );
  }
}
