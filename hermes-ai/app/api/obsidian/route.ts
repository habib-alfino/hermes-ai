import { NextRequest, NextResponse } from "next/server";
import { getVaultStats, listVaultNotes, writeVaultNote } from "@/lib/obsidian";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const stats = getVaultStats();
    const notes = listVaultNotes().map((n) => ({
      title: n.title,
      relativePath: n.relativePath,
      folder: n.folder,
      size: n.size,
      mtime: n.mtime,
      preview: n.content.slice(0, 150).replace(/\n+/g, " "),
    }));

    // Check Nine Router availability.
    let llmOnline = false;
    const configuredModel = process.env.NINEROUTER_MODEL || "";
    const activeModel = /^(gemini|cx|oc)\//.test(configuredModel)
      ? configuredModel
      : "cx/gpt-6-luna";
    const activeUrl = process.env.NINEROUTER_URL || "http://127.0.0.1:20128/v1";
    const nineRouterKey = process.env.NINEROUTER_API_KEY || "";

    // 1. Check 9Router (port 20128)
    if (nineRouterKey) {
      try {
        const pingCtrl = new AbortController();
        const timeout = setTimeout(() => pingCtrl.abort(), 1200);
        try {
          const res = await fetch(`${activeUrl}/models`, {
            headers: { Authorization: `Bearer ${nineRouterKey}` },
            signal: pingCtrl.signal,
          });
          if (res.ok) {
            llmOnline = true;
          }
        } finally {
          clearTimeout(timeout);
        }
      } catch {}
    }

    return NextResponse.json({
      status: "connected",
      stats,
      notes,
      llm: {
        isOnline: llmOnline,
        url: activeUrl,
        model: activeModel,
      },
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to read Obsidian vault", details: String(error) },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { path: notePath, content, append = false } = body;

    if (!notePath || !content) {
      return NextResponse.json(
        { error: "Missing required fields: 'path' and 'content'" },
        { status: 400 }
      );
    }

    const result = writeVaultNote(notePath, content, append);
    if (!result.success) {
      return NextResponse.json(
        { error: "Failed to write note", details: result.error },
        { status: 500 }
      );
    }

    return NextResponse.json({
      status: "success",
      message: `Note saved to Obsidian: ${result.path}`,
      path: result.path,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to process note write", details: String(error) },
      { status: 500 }
    );
  }
}
