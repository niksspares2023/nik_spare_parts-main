"use client";

import { useState, useEffect } from "react";
import { getMediaStats } from "@/actions/media";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ImageIcon, Search, X } from "lucide-react";
import { cn } from "@/lib/utils";

type MediaItem = {
  id: string;
  url: string;
  name: string;
  size: number;
  type: string;
};

type MediaPickerProps = {
  selectedId?: string | null;
  onSelect: (media: MediaItem | null) => void;
};

export default function MediaPicker({ selectedId, onSelect }: MediaPickerProps) {
  const [media, setMedia] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadMedia();
  }, []);

  const loadMedia = async () => {
    try {
      const data = await getMediaStats();
      setMedia(data.media);
    } catch {
      // silently fail
    } finally {
      setLoading(false);
    }
  };

  const filtered = media.filter(
    (m) =>
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.type.startsWith("image/"),
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12 text-muted-foreground">
        Loading media...
      </div>
    );
  }

  if (media.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
        <ImageIcon className="size-12 mb-3 opacity-50" />
        <p>No media files yet</p>
        <p className="text-sm">Upload files in Media Manager first</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
        <Input
          placeholder="Search media..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9"
        />
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 max-h-64 overflow-y-auto p-0.5">
        {filtered.map((item) => {
          const isSelected = selectedId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(isSelected ? null : item)}
              className={cn(
                "relative aspect-video rounded-lg border-2 overflow-hidden transition-all cursor-pointer group",
                isSelected
                  ? "border-primary ring-2 ring-primary/30"
                  : "border-muted hover:border-muted-foreground/30",
              )}
            >
              {item.type.startsWith("image/") ? (
                <img
                  src={item.url}
                  alt={item.name}
                  className="object-cover w-full h-full"
                />
              ) : (
                <div className="flex items-center justify-center w-full h-full bg-muted">
                  <ImageIcon className="size-6 text-muted-foreground" />
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-1.5">
                <p className="text-[10px] text-white truncate">{item.name}</p>
              </div>
              {isSelected && (
                <div className="absolute top-1 right-1 bg-primary text-primary-foreground rounded-full p-0.5">
                  <X className="size-3" />
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
