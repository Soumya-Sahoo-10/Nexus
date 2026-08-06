import { parseResume } from "@/lib/resume/parser";
import { NextRequest, NextResponse } from "next/server";
import pdf from "pdf-parse";
import fs from "fs/promises";
import path from "path";
import { v4 as uuid } from "uuid";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();

    const file = formData.get("resume") as File | null;

    if (!file) {
      return NextResponse.json({ error: "No file uploaded." }, { status: 400 });
    }

    if (file.type !== "application/pdf") {
      return NextResponse.json(
        { error: "Only PDF files are allowed." },
        { status: 400 },
      );
    }

    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: "Resume must be smaller than 5 MB." },
        { status: 400 },
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const fileName = `${uuid()}-${file.name}`;
    const uploadPath = path.join(process.cwd(), "uploads", fileName);

    await fs.writeFile(uploadPath, buffer);

    let parsedResume = null;
    try {
      const data = await pdf(buffer);
      parsedResume = parseResume(data.text);
    } catch (error) {
      console.error("PDF parsing failed:", error);

      return NextResponse.json(
        {
          error: "The PDF was uploaded but could not be parsed.",
        },
        { status: 400 },
      );
    }
    return NextResponse.json({
      success: true,
      fileName,
      filePath: `/uploads/${fileName}`,

      parsedResume,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Something went wrong while uploading the resume." },
      { status: 500 },
    );
  }
}
