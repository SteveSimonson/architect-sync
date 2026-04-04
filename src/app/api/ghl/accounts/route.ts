import { NextRequest, NextResponse } from "next/server";
import { GHLClient } from "@/lib/ghl";
import prisma from "@/lib/prisma";

export async function GET() {
  try {
    const integration = await prisma.integration.findFirst({
      where: { isActive: true },
    });

    if (!integration || !integration.ghlApiKey) {
      return NextResponse.json(
        { error: "GHL not configured" },
        { status: 401 }
      );
    }

    const client = new GHLClient({
      apiKey: integration.ghlApiKey,
      locationId: integration.ghlSubAccountId,
    });

    const accounts = await client.getSocialAccounts();

    return NextResponse.json({ accounts });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to get GHL accounts" },
      { status: 500 }
    );
  }
}
