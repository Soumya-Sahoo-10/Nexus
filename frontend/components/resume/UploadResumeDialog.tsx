"use client";

import { useState } from "react";
import { Upload, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface UploadResumeDialogProps {
  onUploadSuccess?: () => void;
}

export default function UploadResumeDialog({
  onUploadSuccess,
}: UploadResumeDialogProps) {
  const [open, setOpen] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  async function handleUpload() {
    if (!file) return;

    try {
      setUploading(true);
      setError("");

      const formData = new FormData();
      formData.append("resume", file);

      const response = await fetch("/api/resume", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Upload failed.");
      }

      setOpen(false);
      setFile(null);

      onUploadSuccess?.();
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Something went wrong.");
      }
    } finally {
      setUploading(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button size="lg" className="gap-2 bg-blue-600 hover:bg-blue-700" />
        }
      >
        <Upload className="h-5 w-5" />
        Upload Resume
      </DialogTrigger>

      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Upload Resume</DialogTitle>

          <DialogDescription>
            Upload your latest resume in PDF format.
          </DialogDescription>
        </DialogHeader>

        <div className="mt-6 space-y-6">
          <input
            type="file"
            accept=".pdf"
            disabled={uploading}
            onChange={(e) => {
              if (e.target.files?.length) {
                setFile(e.target.files[0]);
                setError("");
              }
            }}
          />

          {file && (
            <div className="rounded-xl border bg-slate-50 p-4">
              <p className="font-medium">{file.name}</p>

              <p className="text-sm text-muted-foreground">
                {(file.size / 1024).toFixed(2)} KB
              </p>
            </div>
          )}

          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-600">
              {error}
            </div>
          )}

          <Button
            className="w-full"
            disabled={!file || uploading}
            onClick={handleUpload}
          >
            {uploading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Uploading...
              </>
            ) : (
              "Upload Resume"
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
