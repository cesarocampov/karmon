import { notFound } from "next/navigation";

import { PageBuilder } from "@/components/pagebuilder";
import { PropertyDetailPage, PropertyIndexPage } from "@/components/properties";
import { client } from "@/lib/sanity/client";
import { sanityFetch } from "@/lib/sanity/live";
import {
  queryPropertyIndexPageData,
  queryPropertySlugPageData,
  querySlugPageData,
  querySlugPagePaths,
  queryPropertyPaths,
} from "@/lib/sanity/query";
import { getSEOMetadata } from "@/lib/seo";
import { handleErrors } from "@/utils";

async function fetchSlugPageData(slug: string, stega = true) {
  return await sanityFetch({
    query: querySlugPageData,
    params: { slug: `/${slug}` },
    stega,
  });
}

async function fetchPropertyIndexPageData(stega = true) {
  return await handleErrors(sanityFetch({ query: queryPropertyIndexPageData, stega }));
}

async function fetchPropertySlugPageData(slug: string, stega = true) {
  return await sanityFetch({
    query: queryPropertySlugPageData,
    params: { slug },
    stega,
  });
}

async function fetchSlugPagePaths() {
  try {
    const [pageSlugs, propertySlugs] = await Promise.all([
      client.fetch(querySlugPagePaths),
      client.fetch(queryPropertyPaths),
    ]);

    const paths: { slug: string[] }[] = [];

    // Add regular page paths
    if (Array.isArray(pageSlugs)) {
      for (const slug of pageSlugs) {
        if (!slug) continue;
        const parts = slug.split("/").filter(Boolean);
        paths.push({ slug: parts });
      }
    }

    // Add property paths
    if (Array.isArray(propertySlugs)) {
      for (const slug of propertySlugs) {
        if (!slug) continue;
        const parts = slug.split("/").filter(Boolean);
        paths.push({ slug: parts });
      }
    }

    return paths;
  } catch (error) {
    console.error("Error fetching slug paths:", error);
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const slugString = `/${slug.join("/")}`;

  // Try to fetch as property first
  if (slugString.startsWith("/properties/")) {
    const { data: propertyData } = await fetchPropertySlugPageData(slugString, false);
    if (propertyData) {
      return getSEOMetadata({
        title: propertyData?.title ?? propertyData?.seoTitle ?? "",
        description: propertyData?.description ?? propertyData?.seoDescription ?? "",
        slug: propertyData?.slug,
        contentId: propertyData?._id,
        contentType: propertyData?._type,
      });
    }
  }

  // Try property index
  if (slugString === "/properties") {
    const [result] = await fetchPropertyIndexPageData(false);
    if (result?.data) {
      return getSEOMetadata({
        title: result.data?.title ?? result.data?.seoTitle ?? "",
        description: result.data?.description ?? result.data?.seoDescription ?? "",
        slug: result.data?.slug,
        contentId: result.data?._id,
        contentType: result.data?._type,
      });
    }
  }

  // Default to regular page
  const { data: pageData } = await fetchSlugPageData(slug.join("/"), false);
  return getSEOMetadata(
    pageData
      ? {
          title: pageData?.title ?? pageData?.seoTitle ?? "",
          description: pageData?.description ?? pageData?.seoDescription ?? "",
          slug: pageData?.slug,
          contentId: pageData?._id,
          contentType: pageData?._type,
        }
      : {}
  );
}

export async function generateStaticParams() {
  const paths = await fetchSlugPagePaths();
  return paths;
}

// Allow dynamic params for paths not generated at build time
export const dynamicParams = true;
export default async function SlugPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const slugString = `/${slug.join("/")}`;

  // Check if this is a property detail page
  if (slugString.startsWith("/properties/")) {
    const { data: propertyData } = await fetchPropertySlugPageData(slugString);
    
    if (!propertyData) {
      return notFound();
    }

    return <PropertyDetailPage {...propertyData} />;
  }

  // Check if this is property index page
  if (slugString === "/properties") {
    const [res, err] = await fetchPropertyIndexPageData();
    
    if (err || !res?.data) {
      return notFound();
    }

    return <PropertyIndexPage {...res.data} />;
  }

  // Default to regular page handling
  const { data: pageData } = await fetchSlugPageData(slug.join("/"));

  if (!pageData) {
    return notFound();
  }

  const { title, pageBuilder, _id, _type } = pageData;

  return !Array.isArray(pageBuilder) || pageBuilder?.length === 0 ? (
    <div className="flex min-h-[50vh] flex-col items-center justify-center p-4 text-center">
      <h1 className="mb-4 font-semibold text-2xl capitalize">{title}</h1>
      <p className="mb-6 text-muted-foreground">
        This page has no content blocks yet.
      </p>
    </div>
  ) : (
    <PageBuilder id={_id} pageBuilder={pageBuilder} type={_type} />
  );
}
