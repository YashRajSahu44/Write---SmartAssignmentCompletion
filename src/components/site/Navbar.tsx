import { motion } from "motion/react";

export function Navbar() {
  const links = [
    { label: "Features", href: "#features" },
    { label: "How It Works", href: "#how" },
    { label: "Writers", href: "#writers" },
    { label: "Pricing", href: "#pricing" },
  ];
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-4 inset-x-0 z-50 flex justify-center px-4"
    >
      <nav className="glass w-full max-w-6xl rounded-full px-5 py-2.5 flex items-center justify-between ring-soft">
        <a href="#" className="flex items-center gap-1.5">
          <span className="text-lg font-semibold tracking-tight text-navy">Write</span>
          <span className="w-1.5 h-1.5 rounded-full bg-teal -mb-1" />
        </a>
        <ul className="hidden md:flex items-center gap-7 text-sm text-muted-foreground">
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.href} className="hover:text-navy transition-colors">{l.label}</a>
            </li>
          ))}
        </ul>
        <a
          href="#"
          className="text-sm font-medium px-4 py-2 rounded-full bg-navy text-primary-foreground hover:opacity-90 transition"
        >
          Sign In
        </a>
      </nav>
    </motion.header>
  );
}
