"use client";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export interface FaqEntry {
  question: string;
  answer: React.ReactNode;
}

const FaqList = ({ entries }: { entries: FaqEntry[] }) => (
  <Accordion type="single" collapsible className="hd-panel px-5 sm:px-7">
    {entries.map((entry) => (
      <AccordionItem
        key={entry.question}
        value={entry.question}
        className="border-border last:border-b-0"
      >
        <AccordionTrigger className="gap-4 py-5 text-left text-base text-foreground hover:text-gold hover:no-underline">
          {entry.question}
        </AccordionTrigger>
        <AccordionContent className="max-w-[70ch] pb-5 text-sm leading-relaxed text-foreground/80">
          {entry.answer}
        </AccordionContent>
      </AccordionItem>
    ))}
  </Accordion>
);

export default FaqList;
