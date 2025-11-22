"use client";
import { Button } from "@workspace/ui/components/button";
import { ChevronRight, LoaderCircle } from "lucide-react";
import { useFormStatus } from "react-dom";
import type { PagebuilderType } from "@/types";
import { RichText } from "../elements/rich-text";

type SubscribeNewsletterProps = PagebuilderType<"subscribeNewsletter">;

export default function SubscribeNewsletterButton() {
  // if using useFormStatus, for the submission logic, you need to use the form action
  const { pending } = useFormStatus();
  return (
    <Button
      aria-label={pending ? "Subscribing..." : "Subscribe to newsletter"}
      className="aspect-square size-8 rounded-none bg-black hover:bg-black/80"
      disabled={pending}
      size="icon"
      type="submit"
    >
      <span className="flex items-center justify-center gap-2">
        {pending ? (
          <LoaderCircle
            aria-hidden="true"
            className="animate-spin text-white"
            size={16}
            strokeWidth={2}
          />
        ) : (
          <ChevronRight
            aria-hidden="true"
            className="text-white"
            size={16}
            strokeWidth={2}
          />
        )}
      </span>
    </Button>
  );
}

export function SubscribeNewsletter({
  title,
  subTitle,
  helperText,
}: SubscribeNewsletterProps) {
  return (
    <section className="px-4 py-8 sm:py-12 md:py-16" id="subscribe">
      <div className="container relative mx-auto overflow-hidden border-b-4 border-black bg-accent px-6 py-12 sm:py-16 md:px-8 md:py-24 lg:py-32">
        <div className="relative z-10 mx-auto text-center">
          <h2 className="mb-4 text-balance font-black text-black text-xl sm:text-3xl md:text-5xl">
            {title}
          </h2>
          {subTitle && (
            <RichText
              className="mb-6 text-balance font-light text-black/80 text-sm sm:mb-8 sm:text-base"
              richText={subTitle}
            />
          )}
          <form
            className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              // custom submit logic
            }}
          >
            <div className="flex items-center justify-between border-b-2 border-black bg-white p-2 pl-4 md:w-96">
              <input
                className="w-full border-e-0 bg-transparent text-black outline-none placeholder:text-black/50 focus-visible:ring-0"
                name="email"
                placeholder="Enter your email address"
                required
                type="email"
              />
              <SubscribeNewsletterButton />
            </div>
          </form>
          {helperText && (
            <RichText
              className="mt-3 font-light text-black/70 text-sm opacity-80 sm:mt-4"
              richText={helperText}
            />
          )}
        </div>
      </div>
    </section>
  );
}
