import { Building2 } from "lucide-react";
import { defineField, defineType } from "sanity";

import { GROUP, GROUPS } from "../../utils/constant";
import { ogFields } from "../../utils/og-fields";
import { seoFields } from "../../utils/seo-fields";
import { pageBuilderField } from "../common";

export const propertyIndex = defineType({
  name: "propertyIndex",
  title: "Property Listing Page",
  type: "document",
  icon: Building2,
  groups: GROUPS,
  description:
    "Configure the main property listings page where all available properties are displayed",
  fields: [
    defineField({
      name: "title",
      type: "string",
      title: "Page Title",
      description: "The main heading for the properties listing page",
      group: GROUP.MAIN_CONTENT,
      validation: (Rule) =>
        Rule.required().error("A title for the property listing page is required"),
      initialValue: "Properties in Spain",
    }),
    defineField({
      name: "description",
      type: "text",
      title: "Description",
      description:
        "A brief description of your property offerings (appears below the title and in search results)",
      group: GROUP.MAIN_CONTENT,
      rows: 3,
      validation: (rule) => [
        rule
          .min(140)
          .warning(
            "The meta description should be at least 140 characters for optimal SEO visibility in search results"
          ),
        rule
          .max(160)
          .warning(
            "The meta description should not exceed 160 characters as it will be truncated in search results"
          ),
      ],
      initialValue:
        "Discover your dream property in Spain. Browse our curated selection of villas, apartments, and homes in prime Spanish locations.",
    }),
    defineField({
      name: "slug",
      type: "slug",
      title: "URL Slug",
      description: "The URL path for the properties page (must be /properties)",
      group: GROUP.MAIN_CONTENT,
      options: {
        source: "title",
        maxLength: 96,
      },
      validation: (Rule) =>
        Rule.required().error("A URL slug is required for the property listing page"),
      initialValue: {
        current: "/properties",
      },
    }),
    defineField({
      name: "displayFeaturedProperties",
      type: "boolean",
      title: "Display Featured Properties",
      description: "Show featured properties in a highlighted section at the top",
      group: GROUP.MAIN_CONTENT,
      initialValue: true,
    }),
    defineField({
      name: "featuredPropertiesCount",
      type: "string",
      title: "Number of Featured Properties",
      description: "How many featured properties to display (if enabled)",
      group: GROUP.MAIN_CONTENT,
      options: {
        list: [
          { title: "1", value: "1" },
          { title: "2", value: "2" },
          { title: "3", value: "3" },
          { title: "4", value: "4" },
        ],
      },
      initialValue: "3",
      hidden: ({ document }) => !document?.displayFeaturedProperties,
    }),
    pageBuilderField,
    ...seoFields.filter((field) => field.name !== "seoHideFromLists"),
    ...ogFields,
  ],
  preview: {
    select: {
      title: "title",
      slug: "slug.current",
    },
    prepare: ({ title, slug }) => ({
      title: title || "Property Listing Page",
      subtitle: `🏠 Property Index | 🔗 ${slug || "properties"}`,
    }),
  },
});

