import { useState } from "react";
import type { MediaAsset } from "@/types";

interface ProductImageGalleryProps {
  images: MediaAsset[];
  alt: string;
}

export function ProductImageGallery({ images, alt }: ProductImageGalleryProps) {
  const [selectedImage, setSelectedImage] = useState(0);

  return (
    <div className="space-y-4">
      <div className="aspect-square overflow-hidden rounded-xl border bg-muted/30">
        <img
          src={images[selectedImage]?.url ?? images[0]?.url}
          alt={alt}
          className="h-full w-full object-contain p-6"
        />
      </div>
      {images.length > 1 && (
        <div className="flex flex-wrap gap-3">
          {images.map((img, idx) => (
            <button
              key={img.public_id ?? idx}
              type="button"
              onClick={() => setSelectedImage(idx)}
              className={`h-20 w-20 cursor-pointer overflow-hidden rounded-lg border p-1 ${
                selectedImage === idx ? "ring-2 ring-primary" : ""
              }`}
            >
              <img
                src={img.url}
                alt={`${alt} ${idx + 1}`}
                className="h-full w-full object-contain"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
