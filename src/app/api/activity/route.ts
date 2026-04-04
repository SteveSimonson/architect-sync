import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "20");
    const status = searchParams.get("status");
    const fileType = searchParams.get("fileType");
    const search = searchParams.get("search");

    const where: any = {};
    if (status && status !== "all") where.status = status;
    if (fileType && fileType !== "all") where.fileType = fileType;
    if (search) {
      where.OR = [
        { fileName: { contains: search } },
        { filePath: { contains: search } },
        { destination: { contains: search } },
      ];
    }

    const [logs, total] = await Promise.all([
      prisma.syncLog.findMany({
        where,
        orderBy: { syncedAt: "desc" },
        skip: (page - 1) * limit,
        take: limit,
        include: { integration: { select: { name: true } } },
      }),
      prisma.syncLog.count({ where }),
    ]);

    return NextResponse.json({
      logs,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to get activity logs" },
      { status: 500 }
    );
  }
}
