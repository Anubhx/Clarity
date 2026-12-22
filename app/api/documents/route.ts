/**
 * Documents List API Route
 * GET /api/documents
 */

import { NextResponse } from "next/server";
import { getServerSupabase } from "@/lib/supabase";
import { requireUser } from "@/lib/require-user";

export async function GET(): Promise<NextResponse> {
  const { userId, denied } = await requireUser();
  if (denied) return denied;

  try {
    const supabase = getServerSupabase();
    const { data, error } = await supabase
      .from("documents")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false });

    if (error) throw error;

    return NextResponse.json({ documents: data || [] });
  } catch (error) {
    console.error("[API/documents] Error:", error);
    return NextResponse.json(
      { error: "Failed to fetch documents" },
      { status: 500 }
    );
  }
}
