import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

/* The user id comes from the verified session, never from the request body or query. */
export async function requireUser() {
  const { userId } = await auth();
  if (userId) return { userId, denied: null };
  return { userId: null, denied: NextResponse.json({ error: "Unauthorized" }, { status: 401 }) };
}
