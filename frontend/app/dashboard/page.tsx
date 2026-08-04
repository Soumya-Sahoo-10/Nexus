"use client";

import { useState } from "react";

export default function Dashboard() {
  const [file, setFile] = useState<File | null>(null);
  const [text, setText] = useState("");

  async function handleUpload() {
    console.log("Upload button clicked");
    console.log(file);
    if (!file) return;

    const formData = new FormData();
    formData.append("resume", file);

    const response = await fetch("/api/resume", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    setText(data.text);
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6 p-8">
      <h1 className="text-4xl font-bold">Resume Upload</h1>

      <input
        type="file"
        accept=".pdf"
        onChange={(e) => {
          if (e.target.files?.length) {
            setFile(e.target.files[0]);
          }
        }}
      />

      <button
        onClick={handleUpload}
        className="rounded-lg bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"
      >
        Upload Resume
      </button>

      {text && (
        <div className="w-full max-w-4xl rounded-lg border p-4">
          <h2 className="mb-2 text-xl font-semibold">Extracted Text</h2>

          <pre className="whitespace-pre-wrap">{text}</pre>
        </div>
      )}
    </main>
  );
}
