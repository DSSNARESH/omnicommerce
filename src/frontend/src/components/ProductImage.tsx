import { useState } from "react";

interface ProductImageProps {
  imageUrl?: string;
  name: string;
  className?: string;
}

export function ProductImage({
  imageUrl,
  name,
  className = "",
}: ProductImageProps) {
  const [failed, setFailed] = useState(false);
  const initial = name.charAt(0).toUpperCase();

  if (!imageUrl || failed) {
    return (
      <div
        className={`flex items-center justify-center bg-muted text-muted-foreground font-bold text-lg select-none ${className}`}
      >
        {initial}
      </div>
    );
  }

  return (
    <img
      src={imageUrl}
      alt={name}
      className={`object-cover ${className}`}
      onError={() => setFailed(true)}
      loading="lazy"
    />
  );
}
