"use client";

import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";

import { SanityImage } from "./elements/sanity-image";

type ImageData = {
  id?: string | null;
  preview?: string | null;
  hotspot?: { x?: number; y?: number } | null;
  crop?: {
    bottom?: number;
    left?: number;
    right?: number;
    top?: number;
  } | null;
  caption?: string | null;
};

type ImageLightboxProps = {
  images: ImageData[];
  currentIndex: number;
  onClose: () => void;
  title?: string | null;
};

export function ImageLightbox({
  images,
  currentIndex: initialIndex,
  onClose,
  title,
}: ImageLightboxProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
      if (e.key === "ArrowLeft") {
        goToPrevious();
      }
      if (e.key === "ArrowRight") {
        goToNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [onClose]);

  const currentImage = images[currentIndex];

  if (!currentImage) {
    return null;
  }

  return (
    <div
      aria-label="Image lightbox"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/95"
      onClick={onClose}
      role="dialog"
    >
      {/* Close button */}
      <button
        aria-label="Close lightbox"
        className="absolute top-4 right-4 z-50 rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20"
        onClick={onClose}
        type="button"
      >
        <X className="size-6" />
      </button>

      {/* Previous button */}
      {images.length > 1 && (
        <button
          aria-label="Previous image"
          className="absolute left-4 z-50 rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20"
          onClick={(e) => {
            e.stopPropagation();
            goToPrevious();
          }}
          type="button"
        >
          <ChevronLeft className="size-8" />
        </button>
      )}

      {/* Image container */}
      <div
        className="relative mx-auto flex h-full max-h-[90vh] w-full max-w-7xl flex-col items-center justify-center p-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative flex max-h-full w-full items-center justify-center">
          <SanityImage
            alt={currentImage.caption ?? `${title} - Image ${currentIndex + 1}`}
            className="max-h-[85vh] w-auto max-w-full rounded-lg object-contain"
            height={1200}
            image={{
              id: currentImage.id ?? null,
              preview: currentImage.preview ?? null,
              hotspot: currentImage.hotspot
                ? {
                    x: currentImage.hotspot.x ?? null,
                    y: currentImage.hotspot.y ?? null,
                  }
                : null,
              crop: currentImage.crop
                ? {
                    bottom: currentImage.crop.bottom ?? null,
                    left: currentImage.crop.left ?? null,
                    right: currentImage.crop.right ?? null,
                    top: currentImage.crop.top ?? null,
                  }
                : null,
            }}
            width={1600}
          />
        </div>

        {/* Caption and counter */}
        <div className="mt-4 text-center">
          {currentImage.caption && (
            <p className="mb-2 text-white text-sm">{currentImage.caption}</p>
          )}
          <p className="text-white/70 text-xs">
            {currentIndex + 1} / {images.length}
          </p>
        </div>
      </div>

      {/* Next button */}
      {images.length > 1 && (
        <button
          aria-label="Next image"
          className="absolute right-4 z-50 rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20"
          onClick={(e) => {
            e.stopPropagation();
            goToNext();
          }}
          type="button"
        >
          <ChevronRight className="size-8" />
        </button>
      )}
    </div>
  );
}

