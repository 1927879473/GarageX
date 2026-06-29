import { NextResponse } from "next/server";
import { feedPosts } from "@/lib/data";

export async function GET() {
  return NextResponse.json({ data: feedPosts });
}
