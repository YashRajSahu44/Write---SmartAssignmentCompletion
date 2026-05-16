import { motion } from "motion/react";

const items = [
  { n: "01", t: "Last Minute Pressure", d: "Deadlines creep up fast and panic-mode submissions become the norm." },
  { n: "02", t: "Poor Quality Submissions", d: "Rushed work leads to low grades and weak academic credibility." },
  { n: "03", t: "Lack of Trusted Help", d: "Unverified tutors and shady services flood every search result." },
  { n: "04", t: "No Real-Time Progress", d: "You hand off work and pray — no updates until the final file lands." },
];

export function Problem() {
  return (
    <section className="relative py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <p className="text-xs uppercase tracking-[0.18em] text-teal font-medium">The problem</p>
          <h2 className="mt-3 text-4xl sm:text-5xl font-semibold tracking-tight text-navy text-balance">
            The student deadline crisis
          </h2>
        </motion.div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((it, i) => (
            <motion.div
              key={it.n}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative bg-card rounded-3xl p-7 border border-border/70 ring-soft hover:-translate-y-1 hover:border-teal/40 transition-all duration-300"
            >
              <div className="text-6xl font-semibold text-navy/[0.07] leading-none">{it.n}</div>
              <h3 className="mt-6 text-lg font-medium text-navy">{it.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{it.d}</p>
              <div className="absolute inset-x-7 bottom-0 h-px bg-gradient-to-r from-transparent via-teal/40 to-transparent opacity-0 group-hover:opacity-100 transition" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
