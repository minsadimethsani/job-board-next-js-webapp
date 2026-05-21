import { NextResponse } from "next/server";
import { getJobFilters } from "@/lib/jobs";

export async function GET() {
  try {
    const filters = await getJobFilters();
    return NextResponse.json(filters);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch filters" }, { status: 500 });
  }
}
