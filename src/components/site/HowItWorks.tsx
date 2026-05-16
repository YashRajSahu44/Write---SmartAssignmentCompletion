import { motion } from "motion/react";
import { Upload, UserCheck, FileDown } from "lucide-react";

const steps = [
  { icon: Upload, t: "Upload Assignment", d: "Drop your brief, deadline, and any reference files." },
  { icon: UserCheck, t: "Match With Writer", d: "We pair you with a verified expert in seconds." },
  { icon: FileDown, t: "Receive Completed Work", d: "Get polished, plagiarism-checked work on time." },
];

export function HowItWorks() {
  return (
    <section id="how" className="relative py-28 px-6 bg-gradient-to-b from-transparent via-white/40 to-transparent">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="text-xs uppercase tracking-[0.18em] text-teal font-medium">How it works</p>
          <h2 className="mt-3 text-4xl sm:text-5xl font-semibold tracking-tight text-navy text-balance">
            Three steps. Zero stress.
          </h2>
        </motion.div>

        <div className="mt-16 relative">
          {/* connecting line */}
          <div className="hidden md:block absolute top-12 left-[12%] right-[12%] h-px overflow-hidden">
            <div className="h-full w-full bg-gradient-to-r from-teal/0 via-teal/60 to-teal/0" />
            <motion.div
              className="absolute top-1/2 -translate-y-1/2 w-24 h-px bg-gradient-to-r from-transparent via-teal to-transparent"
              initial={{ x: "-10%" }}
              whileInView={{ x: "110%" }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              viewport={{ once: false }}
            />
          </div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {steps.map((s, i) => (
              <motion.div
                key={s.t}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="text-center"
              >
                <div className="relative mx-auto w-24 h-24 rounded-full bg-card border border-border ring-soft flex items-center justify-center">
                  <div className="absolute inset-2 rounded-full bg-teal-soft" />
                  <s.icon className="relative w-8 h-8 text-teal" strokeWidth={1.6} />
                  <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-navy text-primary-foreground text-xs font-semibold flex items-center justify-center">
                    {i + 1}
                  </span>
                </div>
                <h3 className="mt-6 text-lg font-medium text-navy">{s.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground max-w-xs mx-auto">{s.d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
