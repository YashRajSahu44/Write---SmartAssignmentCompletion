import { motion } from "motion/react";
import {
  Activity, PenLine, Bot, Zap, ShieldCheck, MessageSquare, FileCheck2, Wallet,
} from "lucide-react";

const features = [
  { icon: Activity, t: "Live Assignment Tracking", d: "Watch your work progress in real time, minute by minute." },
  { icon: PenLine, t: "Handwritten Assignment Experts", d: "Neat, consistent handwriting from vetted specialists." },
  { icon: Bot, t: "AI + Human Assistance", d: "Smart drafts refined by domain-experienced writers." },
  { icon: Zap, t: "Urgent Delivery", d: "Same-day turnaround when the deadline can't wait." },
  { icon: ShieldCheck, t: "Verified Writers", d: "Every writer passes ID and skills verification." },
  { icon: MessageSquare, t: "Real-Time Chat", d: "Talk directly with your writer — no middlemen." },
  { icon: FileCheck2, t: "Plagiarism Check", d: "Originality reports included with every submission." },
  { icon: Wallet, t: "Student Wallet & Rewards", d: "Top up, save, and earn back on every order." },
];

export function Features() {
  return (
    <section id="features" className="relative py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <p className="text-xs uppercase tracking-[0.18em] text-teal font-medium">The solution</p>
          <h2 className="mt-3 text-4xl sm:text-5xl font-semibold tracking-tight text-navy text-balance">
            Everything needed to finish smarter
          </h2>
        </motion.div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f, i) => (
            <motion.div
              key={f.t}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.07 }}
              className="group relative glass rounded-3xl p-6 hover:-translate-y-1 hover:shadow-[0_20px_50px_-20px_rgba(20,184,166,0.35)] transition-all duration-300"
            >
              <div className="w-11 h-11 rounded-2xl bg-teal-soft flex items-center justify-center ring-1 ring-teal/20">
                <f.icon className="w-5 h-5 text-teal" strokeWidth={1.75} />
              </div>
              <h3 className="mt-5 text-[15px] font-medium text-navy">{f.t}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{f.d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
