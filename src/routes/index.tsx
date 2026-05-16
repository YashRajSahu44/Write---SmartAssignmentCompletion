import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { Problem } from "@/components/site/Problem";
import { Features } from "@/components/site/Features";
import { HowItWorks } from "@/components/site/HowItWorks";
import { ForWriters } from "@/components/site/ForWriters";
import { FinalCTA } from "@/components/site/FinalCTA";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Write. — Assignments Done. Stress Gone." },
      {
        name: "description",
        content:
          "Write. connects students with verified academic writers for assignments, handwritten work, notes, PPTs, and urgent submissions.",
      },
      { property: "og:title", content: "Write. — Assignments Done. Stress Gone." },
      {
        property: "og:description",
        content:
          "Academic assistance marketplace connecting students with verified writers.",
      },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap",
      },
    ],
  }),
});

function Index() {
  return (
    <main className="relative min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <Hero />
      <Problem />
      <Features />
      <HowItWorks />
      <ForWriters />
      <FinalCTA />
      <Footer />
    </main>
  );
}
