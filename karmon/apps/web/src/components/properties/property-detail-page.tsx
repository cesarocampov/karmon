import { MapPin } from "lucide-react";

import type { QueryPropertySlugPageDataResult } from "@/lib/sanity/sanity.types";

import { RichText } from "../elements/rich-text";
import { SanityImage } from "../elements/sanity-image";
import { PropertyAmenities } from "./property-amenities";
import { PropertyDetails } from "./property-details";
import { PropertyGallery } from "./property-gallery";
import { PropertyLocationInfo } from "./property-location-info";

type PropertyDetailPageProps = NonNullable<QueryPropertySlugPageDataResult>;

export function PropertyDetailPage({
  title,
  description,
  mainImage,
  gallery,
  price,
  listingType,
  status,
  propertyType,
  location,
  features,
  amenities,
  richText,
}: PropertyDetailPageProps) {
  return (
    <div className="container mx-auto my-8 px-4 md:my-16 md:px-6">
      {/* Hero Section with Image */}
      {mainImage && (
        <div className="relative mb-8 h-[60vh] w-full overflow-hidden md:h-[70vh]">
          <SanityImage
            alt={title}
            className="h-full w-full object-cover object-center"
            height={1080}
            image={mainImage}
            loading="eager"
            style={{ height: "100%", width: "100%" }}
            width={1920}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12">
            <div className="bg-accent border-b-4 border-black p-6 md:p-8">
              <h1 className="font-black text-3xl text-black md:text-5xl">{title}</h1>
              {location && (
                <div className="mt-3 flex items-center gap-2 text-black">
                  <MapPin className="size-5" />
                  <span className="font-medium text-lg">
                    {[location.city, location.region].filter(Boolean).join(", ")}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Mobile details - shown right after hero on mobile only */}
      <div className="mb-8 lg:hidden">
        <PropertyDetails
          bathrooms={features?.bathrooms}
          bedrooms={features?.bedrooms}
          listingType={listingType}
          plotSize={features?.plotSize}
          price={price}
          propertyType={propertyType}
          squareMeters={features?.squareMeters}
          status={status}
          yearBuilt={features?.yearBuilt}
        />
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_400px]">
        <main className="space-y-8">
          {!mainImage && (
            <header className="bg-accent border-b-4 border-black p-6 md:p-8">
              <h1 className="font-black text-3xl text-black md:text-5xl">{title}</h1>
              {location && (
                <div className="mt-3 flex items-center gap-2 text-black">
                  <MapPin className="size-5" />
                  <span className="font-medium text-lg">
                    {[location.city, location.region].filter(Boolean).join(", ")}
                  </span>
                </div>
              )}
            </header>
          )}

          {description && (
            <div className="bg-accent/30 border-l-4 border-black p-6">
              <p className="font-light text-lg leading-relaxed">{description}</p>
            </div>
          )}

          {richText && richText.length > 0 && (
            <div className="space-y-4">
              <h2 className="font-black text-2xl md:text-4xl">Description</h2>
              <div className="prose prose-lg max-w-none font-light dark:prose-invert">
                <RichText richText={richText} />
              </div>
            </div>
          )}

          <PropertyAmenities amenities={amenities} />

          <PropertyGallery
            gallery={
              [
                // Add main image as the first item in the gallery
                ...(mainImage
                  ? [
                      {
                        ...mainImage,
                        hotspot: mainImage.hotspot
                          ? {
                              x: mainImage.hotspot.x ?? undefined,
                              y: mainImage.hotspot.y ?? undefined,
                            }
                          : undefined,
                        crop: mainImage.crop
                          ? {
                              bottom: mainImage.crop.bottom ?? undefined,
                              left: mainImage.crop.left ?? undefined,
                              right: mainImage.crop.right ?? undefined,
                              top: mainImage.crop.top ?? undefined,
                            }
                          : undefined,
                        id: mainImage.id ?? undefined,
                        preview: mainImage.preview ?? undefined,
                        caption: undefined, // Main image typically doesn't have a caption in gallery
                      },
                    ]
                  : []),
                // Then add all other gallery images
                ...(gallery
                  ? gallery.map((img) => ({
                      ...img,
                      hotspot:
                        img.hotspot && img.hotspot.x != null && img.hotspot.y != null
                          ? { x: img.hotspot.x ?? undefined, y: img.hotspot.y ?? undefined }
                          : undefined,
                      crop:
                        img.crop &&
                        (img.crop.top != null ||
                          img.crop.bottom != null ||
                          img.crop.left != null ||
                          img.crop.right != null)
                          ? {
                              top: img.crop.top ?? undefined,
                              bottom: img.crop.bottom ?? undefined,
                              left: img.crop.left ?? undefined,
                              right: img.crop.right ?? undefined,
                            }
                          : undefined,
                      id: img.id ?? undefined,
                      preview: img.preview ?? undefined,
                      caption: img.caption ?? undefined,
                    }))
                  : []),
              ]
            }
            title={title}
          />

          <PropertyLocationInfo location={location} />
        </main>

        <aside className="hidden lg:block">
          <PropertyDetails
            bathrooms={features?.bathrooms}
            bedrooms={features?.bedrooms}
            listingType={listingType}
            plotSize={features?.plotSize}
            price={price}
            propertyType={propertyType}
            squareMeters={features?.squareMeters}
            status={status}
            yearBuilt={features?.yearBuilt}
          />
        </aside>
      </div>
    </div>
  );
}

