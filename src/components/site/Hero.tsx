import { motion } from "motion/react";
import { ArrowRight, Sparkles } from "lucide-react";
import { NetworkBackground } from "./NetworkBackground";

export function Hero() {
  return (
    <section className="relative pt-36 pb-28 overflow-hidden">
      <NetworkBackground />
      <div className="relative max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass text-xs font-medium text-navy/80"
        >
          <Sparkles className="w-3.5 h-3.5 text-teal" />
          Where students get help
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-7 text-5xl sm:text-6xl md:text-7xl font-semibold tracking-[-0.035em] text-navy text-balance leading-[1.02]"
        >
          Assignments Done.
          <br />
          <span className="bg-gradient-to-r from-teal to-emerald-500 bg-clip-text text-transparent">
            Stress Gone.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-6 text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto text-balance"
        >
          Connect with verified academic writers for assignments, handwritten work,
          notes, PPTs, and urgent submissions.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="#"
            className="group inline-flex items-center gap-2 px-5 py-3 rounded-full bg-navy text-primary-foreground text-sm font-medium hover:opacity-90 transition glow-teal"
          >
            Get Started Free
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </a>
          <a
            href="#writers"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full glass text-sm font-medium text-navy hover:bg-white transition"
          >
            Become a Writer
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-14 flex items-center justify-center gap-6 text-xs text-muted-foreground"
        >
          <div className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-teal animate-pulse" /> 12,400+ verified writers</div>
          <div className="hidden sm:block">·</div>
          <div className="hidden sm:flex items-center gap-2">98% on-time delivery</div>
          <div className="hidden sm:block">·</div>
          <div className="hidden sm:flex items-center gap-2">Trusted by 80k students</div>
        </motion.div>
      </div>
    </section>
  );
}
