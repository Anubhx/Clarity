/**
 * Chat API Route
 * POST /api/chat
 */

import { NextRequest, NextResponse } from "next/server";
import { retrievalAgent } from "@/agents/retrieval";
import { getServerSupabase } from "@/lib/supabase";
import { requireUser } from "@/lib/require-user";

export async function POST(request: NextRequest): Promise<NextResponse> {
  const { userId, denied } = await requireUser();
  if (denied) return denied;

  try {
    const body = await request.json();
    const { message, conversation_history = [], document_ids } = body;

    if (!message || typeof message !== "string") {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      );
    }

    // Retrieval searches only the ids it is given, so always pass this user's own.
    const { data: owned, error: ownedError } = await getServerSupabase()
      .from("documents")
      .select("id")
      .eq("user_id", userId);
    if (ownedError) throw ownedError;

    const ownIds: string[] = (owned || []).map((d: { id: string }) => d.id);
    const searchIds = document_ids?.length
      ? ownIds.filter((id) => document_ids.includes(id))
      : ownIds;

    if (searchIds.length === 0) {
      return NextResponse.json({
        answer: "Upload a document first, then ask me about it.",
        citations: [],
        confidence: 0,
        sources_used: [],
      });
    }

    const result = await retrievalAgent(message, conversation_history, searchIds);

    return NextResponse.json({
      answer: result.answer,
      citations: result.citations,
      confidence: result.confidence,
      sources_used: result.sources_used,
    });
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Internal server error";
    console.error("[API/chat] Error:", errorMessage);

    // Return the actual error message so the user knows what happened
    return NextResponse.json(
      {
        answer: `${errorMessage}`,
        citations: [],
        confidence: 0,
        sources_used: [],
      },
      { status: 200 } // Return 200 so the message shows in chat
    );
  }
}
