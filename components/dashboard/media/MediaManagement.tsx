"use client";

import { useState, useEffect, useCallback } from "react";
import { UploadButton } from "@/lib/uploadthing";
import { getMediaStats, deleteMediaFile } from "@/actions/media";
import { Progress } from "@/components/ui/progress";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import {
  Trash2,
  ImageIcon,
  VideoIcon,
  MusicIcon,
  FileTextIcon,
  FileIcon,
  HardDrive,
  Upload,
  Database,
  AlertCircle,
} from "lucide-react";

function formatBytes(bytes: number): string {
  if (bytes === 0) return "0 B";
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.min(
    Math.floor(Math.log(bytes) / Math.log(1024)),
    sizes.length - 1,
  );
  return `${(bytes / Math.pow(1024, i)).toFixed(i > 0 ? 1 : 0)} ${sizes[i]}`;
}

function getFileIcon(type: string) {
  if (type.startsWith("image/")) return ImageIcon;
  if (type.startsWith("video/")) return VideoIcon;
  if (type.startsWith("audio/")) return MusicIcon;
  if (type === "application/pdf" || type.startsWith("text/"))
    return FileTextIcon;
  return FileIcon;
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function MediaManagement() {
  const [media, setMedia] = useState<any[]>([]);
  const [totalSize, setTotalSize] = useState(0);
  const [fileCount, setFileCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const storageLimit = 2 * 1024 * 1024 * 1024; // 2GB

  const loadMedia = useCallback(async () => {
    try {
      const data = await getMediaStats();
      setMedia(data.media);
      setTotalSize(data.totalSize);
      setFileCount(data.fileCount);
    } catch {
      toast.error("Failed to load media");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadMedia();
  }, [loadMedia]);

  const percentage = Math.min((totalSize / storageLimit) * 100, 100);
  const isNearLimit = percentage > 80;
  const isOverLimit = percentage >= 100;

  const handleDelete = async (key: string) => {
    const result = await deleteMediaFile(key);
    if (result.success) {
      toast.success("File deleted");
      loadMedia();
    } else {
      toast.error(result.message || "Failed to delete file");
    }
  };

  const todayCount = media.filter((m) => {
    const d = new Date(m.createdAt);
    const today = new Date();
    return d.toDateString() === today.toDateString();
  }).length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Media Management</h1>
        <p className="text-muted-foreground">
          Upload and manage your media files
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Files</CardTitle>
            <HardDrive className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{fileCount}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Storage Used</CardTitle>
            <Database className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatBytes(totalSize)}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Uploads Today</CardTitle>
            <Upload className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{todayCount}</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Storage Usage</CardTitle>
              <CardDescription>
                {formatBytes(totalSize)} of {formatBytes(storageLimit)} used
              </CardDescription>
            </div>
            {isOverLimit && (
              <div className="flex items-center gap-1 text-destructive text-sm">
                <AlertCircle className="h-4 w-4" />
                Storage full
              </div>
            )}
            {isNearLimit && !isOverLimit && (
              <div className="flex items-center gap-1 text-amber-500 text-sm">
                <AlertCircle className="h-4 w-4" />
                Almost full
              </div>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-2">
          <Progress
            value={percentage}
            className={`h-3 ${isOverLimit ? "[&>[data-slot=progress-indicator]]:bg-destructive" : isNearLimit ? "[&>[data-slot=progress-indicator]]:bg-amber-500" : ""}`}
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>{formatBytes(storageLimit - totalSize)} remaining</span>
            <span>{percentage.toFixed(1)}% used</span>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Upload Files</CardTitle>
          <CardDescription>
            Choose files to upload to your media library
          </CardDescription>
        </CardHeader>
        <CardContent>
          <UploadButton
            endpoint="imageUploader"
            onClientUploadComplete={() => {
              toast.success("Files uploaded successfully!");
              loadMedia();
            }}
            onUploadError={(error: Error) => {
              toast.error(error.message || "Upload failed");
            }}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Uploaded Files</CardTitle>
          <CardDescription>
            {fileCount > 0
              ? `Showing all ${fileCount} file${fileCount === 1 ? "" : "s"}`
              : "No files uploaded yet"}
          </CardDescription>
        </CardHeader>
        <CardContent className="overflow-y-scroll">
          {loading ? (
            <div className="text-center py-12 text-muted-foreground">
              Loading files...
            </div>
          ) : media.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <FileIcon className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p>No media files yet</p>
              <p className="text-sm">Upload your first file above</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {media.map((file) => {
                const Icon = getFileIcon(file.type);
                return (
                  <div
                    key={file.id}
                    className="group relative rounded-lg border bg-card overflow-hidden"
                  >
                    {file.type.startsWith("image/") ? (
                      <div className="aspect-video relative overflow-hidden bg-muted">
                        <img
                          src={file.url}
                          alt={file.name}
                          className="object-cover w-full h-full group-hover:scale-105 transition-transform"
                        />
                      </div>
                    ) : (
                      <div className="aspect-video flex items-center justify-center bg-muted">
                        <Icon className="h-12 w-12 text-muted-foreground" />
                      </div>
                    )}
                    <div className="p-3 space-y-1">
                      <p
                        className="text-sm font-medium truncate"
                        title={file.name}
                      >
                        {file.name}
                      </p>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span>{formatBytes(file.size)}</span>
                        <span>·</span>
                        <span>{file.type.split("/").pop()?.toUpperCase()}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {formatDate(file.createdAt)}
                      </p>
                    </div>
                    <Button
                      variant="destructive"
                      size="icon"
                      className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8"
                      onClick={() => handleDelete(file.key)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
