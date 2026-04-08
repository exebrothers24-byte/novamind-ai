import { cn } from "@/lib/utils";
import { Menu, X, Zap } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./Button";

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "About", href: "#about" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      data-ocid="navbar"
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-smooth",
        scrolled
          ? "glass-strong border-b border-primary/10 shadow-subtle"
          : "bg-transparent border-b border-transparent",
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2 group"
            data-ocid="navbar-logo"
          >
            <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-primary/15 border border-primary/30 group-hover:border-primary/50 transition-smooth">
              <Zap className="w-4 h-4 text-primary" />
              <span className="absolute inset-0 rounded-lg pulse-glow opacity-0 group-hover:opacity-100" />
            </div>
            <span className="font-display font-bold text-lg text-foreground tracking-tight">
              Nova<span className="text-primary cyan-glow-subtle">Mind</span>{" "}
              <span className="text-muted-foreground font-normal text-sm">
                AI
              </span>
            </span>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                type="button"
                key={link.href}
                onClick={() => handleLinkClick(link.href)}
                className="px-4 py-2 text-sm font-display font-medium text-muted-foreground hover:text-foreground transition-smooth rounded-lg hover:bg-muted/30"
                data-ocid={`nav-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Button
              variant="primary"
              size="sm"
              onClick={() => handleLinkClick("#cta")}
              data-ocid="navbar-cta"
            >
              Start Chat
            </Button>
          </div>

          {/* Mobile Toggle */}
          <button
            type="button"
            className="md:hidden p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/30 transition-smooth"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            data-ocid="navbar-mobile-toggle"
          >
            {menuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          className="md:hidden glass-strong border-t border-primary/10 animate-slide-down"
          data-ocid="navbar-mobile-menu"
        >
          <div className="px-4 py-4 space-y-1">
            {navLinks.map((link) => (
              <button
                type="button"
                key={link.href}
                onClick={() => handleLinkClick(link.href)}
                className="w-full text-left px-4 py-3 text-sm font-display font-medium text-muted-foreground hover:text-foreground hover:bg-muted/30 rounded-lg transition-smooth"
              >
                {link.label}
              </button>
            ))}
            <div className="pt-2 pb-1">
              <Button
                variant="primary"
                size="md"
                className="w-full"
                onClick={() => handleLinkClick("#cta")}
                data-ocid="navbar-mobile-cta"
              >
                Start Chat
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
