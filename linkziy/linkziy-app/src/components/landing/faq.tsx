import { SectionHeading } from "@/components/shared/section-heading";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";

const faqs = [
  {
    q: "Is Linkziy safe for my LinkedIn account?",
    a: "Yes. We respect every LinkedIn limit — connection throttling, daily caps, human-paced cadence. Each account runs on a dedicated proxy with isolated sessions and continuous health monitoring.",
  },
  {
    q: "How is this different from Taplio or Expandi?",
    a: "Taplio is content-only. Expandi is outbound-only. Linkziy is the full Growth OS: both engines, one AI layer, one dashboard, one unified inbox — no glue code between them.",
  },
  {
    q: "Do I need a credit card to start?",
    a: "No. The 14-day free trial requires no credit card and gives you full Pro access. Cancel anytime.",
  },
  {
    q: "How does the AI actually work?",
    a: "It runs underneath everything: enriching leads, scoring ICP fit, writing openers from each prospect's profile and posts, generating content in your tone, and drafting inbox replies in seconds.",
  },
  {
    q: "Can I run multiple LinkedIn accounts?",
    a: "Yes — multiple accounts from one dashboard, each on a dedicated proxy with isolated browser sessions. Built for agencies and sales teams scaling at volume.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="relative z-[2] mx-auto max-w-[860px] scroll-mt-20 px-5 py-16 sm:px-8 sm:py-24">
      <SectionHeading eyebrow="FAQ" eyebrowColor="#36e2b4" title="Questions," emphasis="answered." emphasisColor="#36e2b4" align="center" className="mx-auto mb-10" />

      <Accordion type="single" collapsible className="flex flex-col gap-2.5">
        {faqs.map((f, i) => (
          <AccordionItem key={i} value={`item-${i}`}>
            <AccordionTrigger>{f.q}</AccordionTrigger>
            <AccordionContent>{f.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      <p className="mt-7 text-center text-[0.92rem] text-muted-foreground">
        Need something specific?{" "}
        <a href="/contact" className="font-semibold text-accent-light hover:underline">
          Talk to our team →
        </a>
      </p>
    </section>
  );
}
