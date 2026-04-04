import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// POST: Add a new type mapping or campaign mapping
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { type, integrationId, ...data } = body;

    if (!integrationId) {
      return NextResponse.json(
        { error: "Integration ID required" },
        { status: 400 }
      );
    }

    if (type === "type") {
      const mapping = await prisma.typeMapping.create({
        data: {
          sourceType: data.sourceType,
          destination: data.destination,
          integrationId,
        },
      });
      return NextResponse.json({ mapping }, { status: 201 });
    }

    if (type === "campaign") {
      const mapping = await prisma.campaignMapping.create({
        data: {
          dropboxFolder: data.dropboxFolder,
          socialChannel: data.socialChannel,
          itemCount: data.itemCount || 0,
          integrationId,
        },
      });
      return NextResponse.json({ mapping }, { status: 201 });
    }

    return NextResponse.json(
      { error: "Invalid mapping type. Use 'type' or 'campaign'" },
      { status: 400 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to create mapping" },
      { status: 500 }
    );
  }
}

// DELETE: Remove a mapping
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    const type = searchParams.get("type");

    if (!id || !type) {
      return NextResponse.json(
        { error: "ID and type required" },
        { status: 400 }
      );
    }

    if (type === "type") {
      await prisma.typeMapping.delete({ where: { id } });
    } else if (type === "campaign") {
      await prisma.campaignMapping.delete({ where: { id } });
    } else {
      return NextResponse.json(
        { error: "Invalid type" },
        { status: 400 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to delete mapping" },
      { status: 500 }
    );
  }
}
