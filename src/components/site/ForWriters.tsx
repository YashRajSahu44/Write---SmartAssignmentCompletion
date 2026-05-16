import { motion } from "motion/react";
import { ArrowRight, Star, TrendingUp, CheckCircle2 } from "lucide-react";

export function ForWriters() {
  return (
    <section id="writers" className="relative py-28 px-6">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-14 items-center">
        {/* Left: dashboard preview */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="relative glass rounded-3xl p-6 ring-soft">
            {/* earnings card */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground">This month</p>
                <p className="mt-1 text-3xl font-semibold text-navy tracking-tight">$2,847.<span className="text-muted-foreground/60">20</span></p>
              </div>
              <div className="flex items-center gap-1 text-xs font-medium text-teal bg-teal-soft px-2.5 py-1 rounded-full">
                <TrendingUp className="w-3.5 h-3.5" /> +24%
              </div>
            </div>
            {/* chart */}
            <div className="mt-5 h-24 flex items-end gap-1.5">
              {[40, 55, 35, 70, 60, 85, 75, 92, 78, 95, 88, 100].map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  whileInView={{ height: `${h}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.04 }}
                  className="flex-1 rounded-t-md gradient-teal opacity-90"
                />
              ))}
            </div>

            {/* task acceptance */}
            <div className="mt-6 rounded-2xl bg-white/80 border border-border p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-navy">New: Economics Essay (1,500w)</p>
                  <p className="text-xs text-muted-foreground mt-0.5">Due in 18h · $72 payout</p>
                </div>
                <button className="text-xs font-medium px-3 py-1.5 rounded-full bg-navy text-primary-foreground flex items-center gap-1.5">
                  Accept <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>

            {/* ratings */}
            <div className="mt-3 rounded-2xl bg-white/80 border border-border p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-teal text-teal" />
                  ))}
                </div>
                <p className="text-sm font-medium text-navy">4.96</p>
                <p className="text-xs text-muted-foreground">· 312 reviews</p>
              </div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <CheckCircle2 className="w-3.5 h-3.5 text-teal" /> Top Rated
              </div>
            </div>
          </div>

          <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-tr from-teal/20 via-transparent to-teal/10 blur-2xl" />
        </motion.div>

        {/* Right */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-xs uppercase tracking-[0.18em] text-teal font-medium">For writers</p>
          <h2 className="mt-3 text-4xl sm:text-5xl font-semibold tracking-tight text-navy text-balance">
            Earn from your academic skills
          </h2>
          <p className="mt-5 text-base text-muted-foreground max-w-lg leading-relaxed">
            Flexible freelance work, transparent payouts, and a steady stream of
            students who actually value your expertise. Set your own hours and
            watch your reputation compound.
          </p>
          <ul className="mt-7 space-y-3">
            {[
              "Weekly payouts, zero hidden fees",
              "Choose subjects, deadlines, and pace",
              "Build a verified profile that earns trust",
            ].map((x) => (
              <li key={x} className="flex items-center gap-3 text-sm text-navy/85">
                <CheckCircle2 className="w-4 h-4 text-teal" /> {x}
              </li>
            ))}
          </ul>
          <a
            href="#"
            className="mt-9 inline-flex items-center gap-2 px-5 py-3 rounded-full bg-navy text-primary-foreground text-sm font-medium hover:opacity-90 transition glow-teal"
          >
            Apply as a Writer <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
