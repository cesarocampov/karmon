import type { QueryPropertyIndexPageDataResult } from "@/lib/sanity/sanity.types";

import { PageBuilder } from "../pagebuilder";
import { FeaturedPropertyCard, PropertyCard, PropertyHeader } from "./property-card";

type Property = NonNullable<
  NonNullable<QueryPropertyIndexPageDataResult>["properties"]
>[number];

export function PropertyIndexPage({
  properties = [],
  title,
  description,
  pageBuilder = [],
  _id,
  _type,
  displayFeaturedProperties,
  featuredPropertiesCount,
}: NonNullable<QueryPropertyIndexPageDataResult>) {
  const validFeaturedPropertiesCount = featuredPropertiesCount
    ? Number.parseInt(featuredPropertiesCount, 10)
    : 0;

  if (!properties.length) {
    return (
      <main className="container mx-auto my-8 px-4 md:my-16 md:px-6">
        <PropertyHeader description={description} title={title} />
        <div className="bg-accent border-b-4 border-black py-12 text-center">
          <p className="font-medium text-black text-lg">
            No properties available at the moment. Check back soon for new listings!
          </p>
        </div>
        {pageBuilder && pageBuilder.length > 0 && (
          <PageBuilder id={_id} pageBuilder={pageBuilder} type={_type} />
        )}
      </main>
    );
  }

  const shouldDisplayFeaturedProperties =
    displayFeaturedProperties && validFeaturedPropertiesCount > 0;

  const featuredProperties = shouldDisplayFeaturedProperties
    ? properties.filter((prop) => prop.featured).slice(0, validFeaturedPropertiesCount)
    : [];

  const featuredIds = new Set(featuredProperties.map((p) => p._id));
  const remainingProperties = properties.filter((p) => !featuredIds.has(p._id));

  return (
    <main className="bg-background">
      <div className="container mx-auto my-8 px-4 md:my-16 md:px-6">
        <PropertyHeader description={description} title={title} />

        {featuredProperties.length > 0 && (
          <div className="mx-auto mt-8 mb-12 space-y-8 sm:mt-12 md:mt-16 md:space-y-12 lg:mb-20">
            {featuredProperties.map((property: Property) => (
              <FeaturedPropertyCard key={property._id} property={property} />
            ))}
          </div>
        )}

        {remainingProperties.length > 0 && (
          <div className="mt-8 grid grid-cols-1 gap-6 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
            {remainingProperties.map((property: Property) => (
              <PropertyCard key={property._id} property={property} />
            ))}
          </div>
        )}
      </div>

      {pageBuilder && pageBuilder.length > 0 && (
        <PageBuilder id={_id} pageBuilder={pageBuilder} type={_type} />
      )}
    </main>
  );
}

