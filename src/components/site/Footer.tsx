import { Twitter, Instagram, Linkedin, Github } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border/70 px-6 py-12">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-8 md:items-center md:justify-between">
        <div>
          <div className="flex items-center gap-1.5">
            <span className="text-lg font-semibold tracking-tight text-navy">Write</span>
            <span className="w-1.5 h-1.5 rounded-full bg-teal -mb-1" />
          </div>
          <p className="mt-2 text-xs text-muted-foreground max-w-xs">
            The academic assistance marketplace built for students who care about quality.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
          <a href="#" className="hover:text-navy transition">Privacy</a>
          <a href="#" className="hover:text-navy transition">Terms</a>
          <a href="#" className="hover:text-navy transition">Contact</a>
        </div>

        <div className="flex items-center gap-3">
          {[Twitter, Instagram, Linkedin, Github].map((Icon, i) => (
            <a key={i} href="#" className="w-9 h-9 rounded-full glass flex items-center justify-center text-navy/70 hover:text-teal transition">
              <Icon className="w-4 h-4" />
            </a>
          ))}
        </div>
      </div>
      <div className="max-w-6xl mx-auto mt-8 pt-6 border-t border-border/60 text-xs text-muted-foreground flex justify-between">
        <p>© {new Date().getFullYear()} Write. All rights reserved.</p>
        <p>Made for students, by students.</p>
      </div>
    </footer>
  );
}
