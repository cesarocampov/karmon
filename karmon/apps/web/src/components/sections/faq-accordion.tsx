import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@workspace/ui/components/accordion";
import { Badge } from "@workspace/ui/components/badge";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { PagebuilderType } from "@/types";
import { RichText } from "../elements/rich-text";
import { FaqJsonLd } from "../json-ld";

type FaqAccordionProps = PagebuilderType<"faqAccordion">;

export function FaqAccordion({
  eyebrow,
  title,
  subtitle,
  faqs,
  link,
}: FaqAccordionProps) {
  return (
    <section className="my-8 md:my-16" id="faq">
      <FaqJsonLd faqs={faqs} />
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex w-full flex-col items-center">
          <div className="flex flex-col items-center space-y-4 text-center sm:space-y-6 md:text-center">
            <Badge
              className="rounded-none border-b-2 border-b-black border-t-0 border-l-0 border-r-0"
              variant="outline"
            >
              {eyebrow}
            </Badge>
            <h2 className="font-black text-3xl md:text-5xl">{title}</h2>
            <h3 className="text-balance font-light text-black/80 text-lg">
              {subtitle}
            </h3>
          </div>
        </div>
        <div className="mx-auto my-16 max-w-2xl">
          <Accordion
            className="w-full"
            collapsible
            defaultValue="3"
            type="single"
          >
            {faqs?.map((faq, index) => (
              <AccordionItem
                className="border-b-2 border-black py-4"
                key={`AccordionItem-${faq?._id}-${index}`}
                value={faq?._id}
              >
                <AccordionTrigger className="group py-2 font-black text-[15px] leading-6 hover:no-underline md:text-base">
                  {faq?.title}
                </AccordionTrigger>
                <AccordionContent className="pb-2 font-light text-black/80">
                  <RichText
                    className="text-sm md:text-base"
                    richText={faq?.richText ?? []}
                  />
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          {link?.href && (
            <div className="mt-8 w-full border-t-2 border-black bg-accent p-6">
              <p className="mb-2 font-medium text-black/70 text-xs uppercase tracking-wide">{link?.title}</p>
              <Link
                className="flex items-center gap-2 transition-opacity hover:opacity-70"
                href={link.href ?? "#"}
                target={link.openInNewTab ? "_blank" : "_self"}
              >
                <p className="font-black text-[15px] text-black leading-6 md:text-base">
                  {link?.description}
                </p>
                <span className="bg-black p-1">
                  <ArrowUpRight
                    className="text-white"
                    size={16}
                  />
                </span>
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
