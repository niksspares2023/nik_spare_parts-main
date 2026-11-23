'use client';

import Image from "next/image";
import { useState } from "react";

export function UserAvatar({
  src,
  alt,
  initial,
}: {
  src: string;
  alt: string;
  initial: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span className="absolute inset-0 flex items-center justify-center text-sm font-semibold text-foreground">
        {initial}
      </span>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      className="object-cover"
      onError={() => setFailed(true)}
    />
  );
}
