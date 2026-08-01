import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    user: "Soumya",
    resumeScore: 87,
    applications: 14,
    interviews: 3,
  });
}
