import { NextResponse } from "next/server";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  
  try {
    const body = await request.json();
    const { name, email, coverLetter } = body;

    // Server-side validation
    if (!name || name.trim() === "") {
      return NextResponse.json({ error: "Full Name is required" }, { status: 400 });
    }
    
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      return NextResponse.json({ error: "A valid Email Address is required" }, { status: 400 });
    }

    if (!coverLetter || coverLetter.trim().length < 50) {
      return NextResponse.json({ error: "Your cover letter must be at least 50 characters long to ensure quality." }, { status: 400 });
    }

    // Simulate database insertion, file storage, & email sending latency
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Here you would normally save to the Database
    // e.g., await prisma.application.create({ data: { jobId: id, ...body } })

    return NextResponse.json({ 
      success: true, 
      message: "Application submitted successfully" 
    });
    
  } catch (error) {
    return NextResponse.json({ error: "Internal server error processing application" }, { status: 500 });
  }
}
