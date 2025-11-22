"use client";
import { Badge } from "@workspace/ui/components/badge";
import { Bath, Bed, Home, MapPin, Ruler } from "lucide-react";
import Link from "next/link";

import type { QueryPropertyIndexPageDataResult } from "@/lib/sanity/sanity.types";

import { SanityImage } from "../elements/sanity-image";

type Property = NonNullable<
  NonNullable<QueryPropertyIndexPageDataResult>["properties"]
>[number];

type PropertyImageProps = {
  image: Property["mainImage"];
  title?: string | null;
  status?: string | null;
  featured?: boolean | null;
};

function PropertyImage({ image, title, status, featured }: PropertyImageProps) {
  if (!image?.id) {
    return null;
  }

  const statusConfig = {
    available: { label: "Available", className: "bg-green-500" },
    underoffer: { label: "Under Offer", className: "bg-yellow-500" },
    sold: { label: "Sold", className: "bg-red-500" },
    reserved: { label: "Reserved", className: "bg-blue-500" },
  };

  const statusInfo = status ? statusConfig[status as keyof typeof statusConfig] : null;

  return (
    <div className="relative overflow-hidden">
      <SanityImage
        alt={title ?? "Property image"}
        className="aspect-[4/3] w-full bg-gray-100 object-cover"
        height={600}
        image={image}
        width={800}
        loading="eager"
      />
      <div className="absolute top-4 right-4 flex flex-col gap-2">
        {featured && (
          <Badge className="rounded-none border-b-2 border-b-black bg-accent text-black">
            Featured
          </Badge>
        )}
        {statusInfo && (
          <Badge className={`${statusInfo.className} rounded-none border-0 font-medium text-white`}>
            {statusInfo.label}
          </Badge>
        )}
      </div>
    </div>
  );
}

type PropertyFeaturesProps = {
  bedrooms?: number | null;
  bathrooms?: number | null;
  squareMeters?: number | null;
};

function PropertyFeatures({ bedrooms, bathrooms, squareMeters }: PropertyFeaturesProps) {
  return (
    <div className="flex items-center gap-4 text-black text-sm">
      {bedrooms !== null && bedrooms !== undefined && (
        <div className="flex items-center gap-1.5 font-medium">
          <Bed className="size-4" />
          <span>{bedrooms}</span>
        </div>
      )}
      {bathrooms !== null && bathrooms !== undefined && (
        <div className="flex items-center gap-1.5 font-medium">
          <Bath className="size-4" />
          <span>{bathrooms}</span>
        </div>
      )}
      {squareMeters !== null && squareMeters !== undefined && (
        <div className="flex items-center gap-1.5 font-medium">
          <Ruler className="size-4" />
          <span>{squareMeters}m²</span>
        </div>
      )}
    </div>
  );
}

type PropertyLocationProps = {
  city?: string | null;
  region?: string | null;
};

function PropertyLocation({ city, region }: PropertyLocationProps) {
  const locationText = [city, region].filter(Boolean).join(", ");
  
  if (!locationText) {
    return null;
  }

  return (
    <div className="flex items-center gap-1.5 text-black text-sm">
      <MapPin className="size-4" />
      <span className="font-medium">{locationText}</span>
    </div>
  );
}

type PropertyTypeProps = {
  propertyType?: string | null;
};

function PropertyType({ propertyType }: PropertyTypeProps) {
  if (!propertyType) {
    return null;
  }

  const typeLabels = {
    villa: "Villa",
    apartment: "Apartment",
    townhouse: "Townhouse",
    finca: "Finca",
    penthouse: "Penthouse",
    land: "Land",
    commercial: "Commercial",
  };

  return (
    <div className="flex items-center gap-1.5 text-black text-sm">
      <Home className="size-4" />
      <span className="font-medium">{typeLabels[propertyType as keyof typeof typeLabels] || propertyType}</span>
    </div>
  );
}

type PropertyPriceProps = {
  price?: number | null;
  listingType?: string | null;
};

function PropertyPrice({ price, listingType }: PropertyPriceProps) {
  if (!price) {
    return <p className="font-black text-2xl text-black md:text-3xl">Price on Request</p>;
  }

  const isRental = listingType === "rent";
  const suffix = isRental ? "/month" : "";

  return (
    <div className="flex flex-wrap items-baseline gap-2">
      <p className="font-black text-2xl text-black md:text-3xl">
        €{new Intl.NumberFormat("es-ES").format(price)}
      </p>
      {suffix && <span className="text-base text-black/70">{suffix}</span>}
      <Badge
        className="rounded-none border-b-2 border-b-black border-t-0 border-l-0 border-r-0 bg-background text-black"
        variant="outline"
      >
        {isRental ? "For Rent" : "For Sale"}
      </Badge>
    </div>
  );
}

type PropertyContentProps = {
  title: string | null;
  slug: string | null;
  description: string | null;
  isFeatured?: boolean;
};

function PropertyContent({
  title,
  slug,
  description,
  isFeatured,
}: PropertyContentProps) {
  const HeadingTag = isFeatured ? "h2" : "h3";
  const headingClasses = isFeatured
    ? "mt-3 text-3xl font-black leading-tight text-black"
    : "mt-2 text-xl font-black leading-tight text-black";

  return (
    <div className="group relative">
      <HeadingTag className={headingClasses}>
        <Link href={slug ?? "#"}>
          <span className="absolute inset-0" />
          {title}
        </Link>
      </HeadingTag>
      <p className="mt-2 line-clamp-2 font-light text-black/80 text-sm leading-6">
        {description}
      </p>
    </div>
  );
}

type PropertyCardProps = {
  property: Property;
};

export function FeaturedPropertyCard({ property }: PropertyCardProps) {
  const {
    title,
    slug,
    description,
    mainImage,
    price,
    listingType,
    status,
    featured,
    propertyType,
    location,
    features,
  } = property ?? {};

  return (
    <article className="grid w-full grid-cols-1 gap-0 overflow-hidden border-b-4 border-black bg-accent lg:grid-cols-2">
      <PropertyImage
        featured={featured}
        image={mainImage}
        status={status}
        title={title}
      />
      <div className="space-y-6 p-6 md:p-8">
        <div className="space-y-3">
          <PropertyPrice listingType={listingType} price={price} />
          <div className="flex flex-wrap gap-3">
            <PropertyLocation city={location?.city} region={location?.region} />
            <PropertyType propertyType={propertyType} />
          </div>
        </div>
        <PropertyContent
          description={description}
          isFeatured
          slug={slug}
          title={title}
        />
        <PropertyFeatures
          bathrooms={features?.bathrooms}
          bedrooms={features?.bedrooms}
          squareMeters={features?.squareMeters}
        />
      </div>
    </article>
  );
}

export function PropertyCard({ property }: PropertyCardProps) {
  if (!property) {
    return (
      <article className="flex h-full w-full flex-col gap-0 border-b-4 border-black bg-accent">
        <div className="aspect-[4/3] w-full shrink-0 animate-pulse bg-muted" />
        <div className="flex flex-1 flex-col space-y-2 p-6">
          <div className="h-6 w-32 animate-pulse bg-muted" />
          <div className="h-4 w-24 animate-pulse bg-muted" />
          <div className="h-6 w-full animate-pulse bg-muted" />
          <div className="h-4 w-3/4 animate-pulse bg-muted" />
        </div>
      </article>
    );
  }

  const {
    title,
    slug,
    description,
    mainImage,
    price,
    listingType,
    status,
    featured,
    propertyType,
    location,
    features,
  } = property;

  return (
    <article className="group flex h-full w-full flex-col gap-0 overflow-hidden border-b-4 border-black bg-accent transition-all hover:shadow-xl">
      <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden">
        <PropertyImage
          featured={featured}
          image={mainImage}
          status={status}
          title={title}
        />
      </div>
      <div className="flex w-full flex-1 flex-col justify-between space-y-4 p-6">
        <div className="space-y-4">
          <div className="space-y-3">
            <PropertyPrice listingType={listingType} price={price} />
            <div className="flex flex-wrap gap-3">
              <PropertyLocation city={location?.city} region={location?.region} />
              <PropertyType propertyType={propertyType} />
            </div>
          </div>
          <PropertyContent description={description} slug={slug} title={title} />
        </div>
        <PropertyFeatures
          bathrooms={features?.bathrooms}
          bedrooms={features?.bedrooms}
          squareMeters={features?.squareMeters}
        />
      </div>
    </article>
  );
}

export function PropertyHeader({
  title,
  description,
}: {
  title: string | null;
  description: string | null;
}) {
  return (
    <div className="mx-auto mb-12 max-w-4xl text-center md:mb-16">
      <h1 className="font-black text-4xl text-black md:text-6xl">{title}</h1>
      <p className="mt-6 font-light text-black/80 text-lg leading-8">
        {description}
      </p>
    </div>
  );
}

