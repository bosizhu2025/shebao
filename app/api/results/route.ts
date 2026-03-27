import { NextResponse } from "next/server";
import { getResults } from "@/lib/supabase";

export async function GET() {
  try {
    const results = await getResults();
    return NextResponse.json(results);
  } catch (error) {
    console.error("Results error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "获取结果失败" },
      { status: 500 }
    );
  }
}