import * as React from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Mail, MessageCircle, Clock, ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { AmbientBlobs } from "@/components/shared/ambient-blobs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { sleep } from "@/lib/utils";

const contactPoints = [
  { icon: Mail, title: "Email us", desc: "hello@linkziy.com", note: "For general questions" },
  { icon: MessageCircle, title: "Talk to sales", desc: "Book a 20-min call", note: "For Scale plan & agencies" },
  { icon: Clock, title: "Support hours", desc: "Mon–Fri, 9am–6pm ET", note: "Avg reply time: 2 hours" },
];

export function ContactPage() {
  const [loading, setLoading] = React.useState(false);
  React.useEffect(() => window.scrollTo(0, 0), []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await sleep(800);
    setLoading(false);
    toast.success("Message sent — we'll get back to you within a day.");
    (e.target as HTMLFormElement).reset();
  };

  return (
    <div>
      <div className="relative pt-[120px] sm:pt-[150px]">
        <AmbientBlobs />
        <div className="relative z-[2] mx-auto max-w-3xl px-5 text-center sm:px-8">
          <SectionHeading
            eyebrow="Contact"
            title="Let's talk about your"
            emphasis="LinkedIn pipeline."
            description="Questions about plans, features, or migrating from another tool? Our team usually replies within a day."
            align="center"
            className="mx-auto"
          />
        </div>
      </div>

      <section className="relative z-[2] mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {contactPoints.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.45 }}
              className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6"
            >
              <span className="mb-3.5 flex h-10 w-10 items-center justify-center rounded-xl border border-primary/25 bg-primary-soft text-primary-light">
                <c.icon className="h-5 w-5" />
              </span>
              <h3 className="mb-1 text-[0.95rem] font-semibold text-foreground">{c.title}</h3>
              <p className="text-[0.9rem] text-foreground/80">{c.desc}</p>
              <p className="mt-1 text-[0.78rem] text-muted-foreground-2">{c.note}</p>
            </motion.div>
          ))}
        </div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass-card mt-10 p-6 sm:p-9"
        >
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="c-name">Full name</Label>
              <Input id="c-name" required placeholder="Jordan Casey" />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="c-email">Work email</Label>
              <Input id="c-email" type="email" required placeholder="you@company.com" />
            </div>
          </div>
          <div className="mt-5 flex flex-col gap-1.5">
            <Label>What's this about?</Label>
            <Select defaultValue="general">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="general">General question</SelectItem>
                <SelectItem value="sales">Sales / Scale plan</SelectItem>
                <SelectItem value="support">Product support</SelectItem>
                <SelectItem value="partnership">Partnership</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="mt-5 flex flex-col gap-1.5">
            <Label htmlFor="c-message">Message</Label>
            <Textarea id="c-message" required placeholder="Tell us a bit about what you're looking for…" rows={5} />
          </div>
          <Button type="submit" loading={loading} className="mt-6">
            {!loading && (
              <>
                Send message <ArrowRight className="h-4 w-4 opacity-75" />
              </>
            )}
          </Button>
        </motion.form>
      </section>
    </div>
  );
}
