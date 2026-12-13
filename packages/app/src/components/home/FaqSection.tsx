'use client';

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

export interface FaqItem {
  key: string;
  question: string;
  answer: string;
}

interface FaqSectionProps {
  title: string;
  subtitle: string;
  items: FaqItem[];
}

export default function FaqSection({ title, subtitle, items }: FaqSectionProps) {
  return (
    <section className="border-y border-gray-200 bg-gray-50 py-16">
      <div className="mx-auto max-w-3xl px-4">
        <div className="mb-12 text-center">
          <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">{title}</h2>
          <p className="mt-3 text-gray-600">{subtitle}</p>
        </div>

        <Accordion
          type="single"
          collapsible
          className="space-y-2">
          {items.map((item) => (
            <AccordionItem
              key={item.key}
              value={item.key}
              className="rounded-lg border border-gray-200 bg-white px-5 last:border-b">
              <AccordionTrigger className="py-4 text-sm font-medium text-gray-900 hover:no-underline">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="pb-4 leading-relaxed text-gray-600">{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
