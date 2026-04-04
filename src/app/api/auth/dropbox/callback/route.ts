import { NextRequest, NextResponse } from "next/server";
import { DropboxClient } from "@/lib/dropbox";
import prisma from "@/lib/prisma";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const code = searchParams.get("code");

    if (!code) {
      return NextResponse.redirect(
        new URL("/settings?error=no_code", request.url)
      );
    }

    // Exchange code for tokens
    const tokens = await DropboxClient.exchangeCode(code);

    // Get account info
    const client = new DropboxClient({
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
    });
    const account = await client.getCurrentAccount();

    // Update or create integration with Dropbox credentials
    let integration = await prisma.integration.findFirst({
      orderBy: { createdAt: "desc" },
    });

    if (integration) {
      await prisma.integration.update({
        where: { id: integration.id },
        data: {
          dropboxToken: tokens.accessToken,
          dropboxRefresh: tokens.refreshToken,
          dropboxAccount: account.email,
        },
      });
    } else {
      await prisma.integration.create({
        data: {
          name: "Default Integration",
          dropboxFolder: "/SocialMediaPosts",
          dropboxAccount: account.email,
          dropboxToken: tokens.accessToken,
          dropboxRefresh: tokens.refreshToken,
          ghlApiKey: "",
          ghlSubAccountId: "",
          ghlSubAccountName: "",
        },
      });
    }

    // Redirect to settings with success
    return NextResponse.redirect(
      new URL("/settings?dropbox=connected", request.url)
    );
  } catch (error: any) {
    console.error("Dropbox OAuth error:", error);
    return NextResponse.redirect(
      new URL(`/settings?error=${encodeURIComponent(error.message)}`, request.url)
    );
  }
}
