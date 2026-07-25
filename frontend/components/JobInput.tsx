"use client";

import { useState } from "react";

export default function JobInput() {
  const [jobDescription, setJobDescription] = useState("");

  return (
    <div>
      <textarea
        className="border rounded-lg p-4 w-full h-40"
        value={jobDescription}
        onChange={(e) => setJobDescription(e.target.value)}
      />
    </div>
  );
}
