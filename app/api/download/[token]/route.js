import path from "path";
import { promises as fs } from "fs";
import { NextResponse } from "next/server";
import { verifyDownloadToken } from "@/lib/tokens";

export const runtime = "nodejs";

function safeFileName(fileName) {
  const base = path.basename(String(fileName || ""));
  if (!base.toLowerCase().endsWith(".rbxm") && !base.toLowerCase().endsWith(".rbxmx")) {
    return null;
  }
  return base;
}

export async function GET(_request, context) {
  const { token } = await context.params;
  const payload = verifyDownloadToken(token);

  if (!payload) {
    return NextResponse.json({ message: "Download link is invalid or expired." }, { status: 401 });
  }

  const fileName = safeFileName(payload.fileName);
  if (!fileName) {
    return NextResponse.json({ message: "Invalid file." }, { status: 400 });
  }

  const filePath = path.join(process.cwd(), "private-files", fileName);

  try {
    const file = await fs.readFile(filePath);
    return new Response(file, {
      headers: {
        "Content-Type": "application/octet-stream",
        "Content-Disposition": `attachment; filename="${fileName}"`,
        "Cache-Control": "no-store"
      }
    });
  } catch {
    return NextResponse.json(
      { message: `RBXM file "${fileName}" has not been uploaded yet.` },
      { status: 404 }
    );
  }
}

