import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export function FinalCTA() {
  return (
    <section id="pricing" className="relative py-28 px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
        className="relative max-w-4xl mx-auto rounded-[2rem] overflow-hidden p-12 sm:p-16 text-center ring-soft"
        style={{
          background:
            "radial-gradient(120% 120% at 50% 0%, oklch(0.95 0.06 175) 0%, oklch(0.99 0.01 200) 60%)",
        }}
      >
        <div aria-hidden className="absolute inset-0 opacity-50 pointer-events-none"
          style={{ backgroundImage: "radial-gradient(circle at 1px 1px, rgba(20,184,166,0.15) 1px, transparent 0)", backgroundSize: "22px 22px" }} />
        <div className="relative">
          <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight text-navy text-balance">
            Ready to stop worrying<br className="hidden sm:block" /> about deadlines?
          </h2>
          <p className="mt-5 text-muted-foreground max-w-xl mx-auto">
            Join thousands of students who finish smarter, sleep better, and submit on time.
          </p>
          <a
            href="#"
            className="mt-8 inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-navy text-primary-foreground text-sm font-medium hover:opacity-90 transition glow-teal"
          >
            Start With Write. <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
