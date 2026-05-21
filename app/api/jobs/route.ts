import { NextResponse } from "next/server";
import { getJobs } from "@/lib/jobs";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  
  const search = searchParams.get("search") || undefined;
  const location = searchParams.get("location") || undefined;
  const type = searchParams.get("type") || undefined;
  const workplace = searchParams.get("workplace") || undefined;
  const page = parseInt(searchParams.get("page") || "1");
  const limit = parseInt(searchParams.get("limit") || "5");

  try {
    const data = await getJobs({
      search,
      location,
      type,
      workplace,
      page,
      limit,
    });
    
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch jobs" }, { status: 500 });
  }
}
