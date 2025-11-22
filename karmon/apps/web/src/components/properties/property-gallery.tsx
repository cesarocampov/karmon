"use client";

import { useState } from "react";

import { ImageLightbox } from "../image-lightbox";
import { SanityImage } from "../elements/sanity-image";

type PropertyGalleryProps = {
  gallery?: Array<{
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
  }> | null;
  title?: string | null;
};

export function PropertyGallery({ gallery, title }: PropertyGalleryProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  if (!gallery || gallery.length === 0) {
    return null;
  }

  const openLightbox = (index: number) => {
    setSelectedImageIndex(index);
    setLightboxOpen(true);
  };

  return (
    <>
      <div className="space-y-6">
        <h2 className="font-black text-2xl md:text-4xl">Gallery</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {gallery.map((image, index) => (
            <button
              className="group relative overflow-hidden border-b-4 border-black bg-accent text-left"
              key={image.id ?? index}
              onClick={() => openLightbox(index)}
              type="button"
            >
              <SanityImage
                alt={image.caption ?? `${title} - Image ${index + 1}`}
                className="aspect-[4/3] w-full cursor-pointer object-cover transition-transform group-hover:scale-105"
                height={400}
                image={{
                  id: image.id ?? null,
                  preview: image.preview ?? null,
                  hotspot: image.hotspot
                    ? {
                        x: image.hotspot.x ?? null,
                        y: image.hotspot.y ?? null,
                      }
                    : null,
                  crop: image.crop
                    ? {
                        bottom: image.crop.bottom ?? null,
                        left: image.crop.left ?? null,
                        right: image.crop.right ?? null,
                        top: image.crop.top ?? null,
                      }
                    : null,
                }}
                loading="eager"
                width={600}
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/30">
                <span className="translate-y-4 font-black text-white opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100">
                  Click to enlarge
                </span>
              </div>
              {image.caption && (
                <p className="bg-accent p-2 font-medium text-black text-sm">{image.caption}</p>
              )}
            </button>
          ))}
        </div>
      </div>

      {lightboxOpen && (
        <ImageLightbox
          currentIndex={selectedImageIndex}
          images={gallery}
          onClose={() => setLightboxOpen(false)}
          title={title}
        />
      )}
    </>
  );
}

