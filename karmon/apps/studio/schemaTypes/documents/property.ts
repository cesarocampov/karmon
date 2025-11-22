import {
  orderRankField,
  orderRankOrdering,
} from "@sanity/orderable-document-list";
import { Home } from "lucide-react";
import { defineArrayMember, defineField, defineType } from "sanity";

import { GROUP, GROUPS } from "../../utils/constant";
import { ogFields } from "../../utils/og-fields";
import { seoFields } from "../../utils/seo-fields";
import { documentSlugField, richTextField } from "../common";

export const property = defineType({
  name: "property",
  title: "Property",
  type: "document",
  icon: Home,
  groups: GROUPS,
  orderings: [orderRankOrdering],
  description:
    "A property listing for properties in Spain. Add details about location, price, features, and images to showcase each property.",
  fields: [
    orderRankField({ type: "property" }),
    defineField({
      name: "title",
      type: "string",
      title: "Title",
      description: "The name or headline for this property listing",
      group: GROUP.MAIN_CONTENT,
      validation: (Rule) => Rule.required().error("A property title is required"),
    }),
    defineField({
      title: "Description",
      name: "description",
      type: "text",
      rows: 3,
      description:
        "A brief summary of the property (appears in search results and listing cards)",
      group: GROUP.MAIN_CONTENT,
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
    }),
    documentSlugField("property", {
      group: GROUP.MAIN_CONTENT,
    }),
    defineField({
      name: "listingType",
      type: "string",
      title: "Listing Type",
      description: "Is this property for sale or for rent?",
      group: GROUP.MAIN_CONTENT,
      options: {
        list: [
          { title: "For Sale", value: "sale" },
          { title: "For Rent", value: "rent" },
        ],
        layout: "radio",
      },
      initialValue: "sale",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "price",
      type: "number",
      title: "Price (€)",
      description: "The listing price in Euros (per month for rentals, total for sales)",
      group: GROUP.MAIN_CONTENT,
      validation: (Rule) => Rule.required().positive().error("A valid price is required"),
    }),
    defineField({
      name: "location",
      type: "object",
      title: "Location",
      description: "Details about where the property is located in Spain",
      group: GROUP.MAIN_CONTENT,
      fields: [
        defineField({
          name: "city",
          type: "string",
          title: "City",
          description: "The city or town where the property is located",
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: "region",
          type: "string",
          title: "Region/Province",
          description: "The autonomous community or province (e.g., Andalusia, Catalonia, Valencia)",
        }),
        defineField({
          name: "address",
          type: "string",
          title: "Street Address",
          description: "Full street address (optional for privacy)",
        }),
        defineField({
          name: "postalCode",
          type: "string",
          title: "Postal Code",
        }),
       
      ],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "propertyType",
      type: "string",
      title: "Property Type",
      description: "The type of property being listed",
      group: GROUP.MAIN_CONTENT,
      options: {
        list: [
          { title: "Villa", value: "villa" },
          { title: "Apartment", value: "apartment" },
          { title: "Townhouse", value: "townhouse" },
          { title: "Finca/Country House", value: "finca" },
          { title: "Penthouse", value: "penthouse" },
          { title: "Land/Plot", value: "land" },
          { title: "Commercial", value: "commercial" },
        ],
        layout: "dropdown",
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "features",
      type: "object",
      title: "Property Features",
      description: "Key specifications and features",
      group: GROUP.MAIN_CONTENT,
      fields: [
        defineField({
          name: "bedrooms",
          type: "number",
          title: "Bedrooms",
          validation: (Rule) => Rule.required().min(0).integer(),
        }),
        defineField({
          name: "bathrooms",
          type: "number",
          title: "Bathrooms",
          validation: (Rule) => Rule.required().min(0),
        }),
        defineField({
          name: "squareMeters",
          type: "number",
          title: "Size (m²)",
          description: "Total built area in square meters",
          validation: (Rule) => Rule.required().positive(),
        }),
        defineField({
          name: "plotSize",
          type: "number",
          title: "Plot Size (m²)",
          description: "Land plot size (if applicable)",
        }),
        defineField({
          name: "yearBuilt",
          type: "number",
          title: "Year Built",
          validation: (Rule) => Rule.min(1800).max(new Date().getFullYear() + 2),
        }),
      ],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "amenities",
      type: "array",
      title: "Amenities",
      description: "Select all amenities available at this property",
      group: GROUP.MAIN_CONTENT,
      of: [
        defineArrayMember({
          type: "string",
        }),
      ],
      options: {
        list: [
          { title: "Swimming Pool", value: "pool" },
          { title: "Garden", value: "garden" },
          { title: "Garage/Parking", value: "parking" },
          { title: "Terrace", value: "terrace" },
          { title: "Balcony", value: "balcony" },
          { title: "Sea View", value: "seaview" },
          { title: "Mountain View", value: "mountainview" },
          { title: "Air Conditioning", value: "aircon" },
          { title: "Central Heating", value: "heating" },
          { title: "Fireplace", value: "fireplace" },
          { title: "Elevator", value: "elevator" },
          { title: "Security System", value: "security" },
          { title: "Furnished", value: "furnished" },
          { title: "Storage Room", value: "storage" },
          { title: "Gym", value: "gym" },
          { title: "Beach Access", value: "beachaccess" },
        ],
      },
    }),
    defineField({
      name: "mainImage",
      title: "Main Image",
      description:
        "The primary photo that will appear as the hero image and in property cards",
      type: "image",
      group: GROUP.MAIN_CONTENT,
      validation: (Rule) => Rule.required(),
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: "gallery",
      type: "array",
      title: "Image Gallery",
      description: "Additional photos showcasing the property",
      group: GROUP.MAIN_CONTENT,
      of: [
        defineArrayMember({
          type: "image",
          options: {
            hotspot: true,
          },
          fields: [
            defineField({
              name: "caption",
              type: "string",
              title: "Caption",
              description: "Optional description of what's shown in this image",
            }),
          ],
        }),
      ],
      validation: (Rule) => Rule.max(20),
    }),
    defineField({
      name: "status",
      type: "string",
      title: "Listing Status",
      description: "Current availability status of the property",
      group: GROUP.MAIN_CONTENT,
      options: {
        list: [
          { title: "Available", value: "available" },
          { title: "Under Offer", value: "underoffer" },
          { title: "Sold", value: "sold" },
          { title: "Reserved", value: "reserved" },
        ],
        layout: "radio",
      },
      initialValue: "available",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "featured",
      type: "boolean",
      title: "Featured Property",
      description: "Highlight this property on the listings page",
      group: GROUP.MAIN_CONTENT,
      initialValue: false,
    }),
    richTextField,
    ...seoFields,
    ...ogFields,
  ],
  preview: {
    select: {
      title: "title",
      media: "mainImage",
      city: "location.city",
      price: "price",
      listingType: "listingType",
      bedrooms: "features.bedrooms",
      status: "status",
      featured: "featured",
      slug: "slug.current",
    },
    prepare: ({
      title,
      media,
      city,
      price,
      bedrooms,
      status,
      featured,
      slug,
      listingType,
    }) => {
      const statusEmojiMap: Record<string, string> = {
        available: "✅",
        underoffer: "⏳",
        sold: "❌",
        reserved: "🔒",
      };
      const statusEmoji = statusEmojiMap[status] || "❓";

      const featuredEmoji = featured ? "⭐" : "";
      const typeEmoji = listingType === "rent" ? "📅" : "💰";
      const priceFormatted = price
        ? `€${new Intl.NumberFormat("es-ES").format(price)}${listingType === "rent" ? "/mo" : ""}`
        : "Price TBD";
      const bedroomInfo = bedrooms ? `🛏️ ${bedrooms}` : "";
      const locationInfo = city ? `📍 ${city}` : "";

      return {
        title: title || "Untitled Property",
        media,
        subtitle: `${featuredEmoji} ${statusEmoji} ${typeEmoji} ${priceFormatted} | ${bedroomInfo} | ${locationInfo} | 🔗 ${slug}`,
      };
    },
  },
});

