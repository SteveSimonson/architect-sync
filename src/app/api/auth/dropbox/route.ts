import { NextResponse } from "next/server";
import { DropboxClient } from "@/lib/dropbox";

export async function GET() {
  try {
    const authUrl = DropboxClient.getAuthUrl();
    return NextResponse.json({ authUrl });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to generate auth URL" },
      { status: 500 }
    );
  }
}
