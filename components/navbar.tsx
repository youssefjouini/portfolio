import { Download, Sparkles } from "lucide-react";
import { navItems, profile } from "@/data/portfolio";
import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/8 bg-slate-950/55 backdrop-blur-xl">
      <nav className="section-shell flex h-16 items-center justify-between">
        <a href="#top" className="flex items-center gap-2 text-sm font-semibold text-white">
          <span className="grid h-8 w-8 place-items-center rounded-md bg-cyan-300 text-slate-950">
            <Sparkles className="h-4 w-4" />
          </span>
          YJ
        </a>
        <div className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm text-slate-300 transition hover:bg-white/8 hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </div>
        <Button asChild size="sm">
          <a href={profile.cv} download>
            <Download className="h-4 w-4" />
            CV
          </a>
        </Button>
      </nav>
    </header>
  );
}
