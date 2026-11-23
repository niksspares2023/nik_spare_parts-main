"use client";
import { UploadButton } from "@/lib/uploadthing";
import React from "react";
import { toast } from "sonner";

export default function MediaUploadButton() {
  return (
    <div>
      <UploadButton
        endpoint="imageUploader"
        onClientUploadComplete={(res) => {
          // Do something with the response
          console.log("Files: ", res);
          toast.success("Files uploaded successfully!");
        }}
        onUploadError={(error: Error) => {
          // Do something with the error.
          console.error("Upload error: ", error);
        }}
      />
    </div>
  );
}
