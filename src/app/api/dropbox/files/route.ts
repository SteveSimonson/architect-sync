import { NextRequest, NextResponse } from "next/server";
import { DropboxClient } from "@/lib/dropbox";
import prisma from "@/lib/prisma";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const path = searchParams.get("path") || "/SocialMediaPosts";

    const integration = await prisma.integration.findFirst({
      where: { isActive: true, dropboxToken: { not: null } },
    });

    if (!integration || !integration.dropboxToken) {
      return NextResponse.json(
        { error: "Dropbox not connected" },
        { status: 401 }
      );
    }

    const client = new DropboxClient({
      accessToken: integration.dropboxToken,
      refreshToken: integration.dropboxRefresh || undefined,
    });

    const result = await client.listFolder(path);

    return NextResponse.json({
      files: result.entries,
      cursor: result.cursor,
      hasMore: result.hasMore,
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to list files" },
      { status: 500 }
    );
  }
}
