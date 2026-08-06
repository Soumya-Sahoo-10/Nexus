import { NextRequest, NextResponse } from "next/server";
import pdf from "pdf-parse";
import fs from "fs/promises";
import path from "path";
import { v4 as uuid } from "uuid";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();

    const file = formData.get("resume") as File;

    if (!file) {
      return NextResponse.json({ error: "No file uploaded." }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const fileName = `${uuid()}-${file.name}`;

    const uploadPath = path.join(process.cwd(), "uploads", fileName);

    await fs.writeFile(uploadPath, buffer);

    const data = await pdf(buffer);

    return NextResponse.json({
      success: true,
      fileName,
      filePath: `/uploads/${fileName}`,
      text: data.text,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to upload resume." },
      { status: 500 },
    );
  }
}
