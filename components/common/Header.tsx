"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/common/ThemeToggle";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  // Handle scroll effect for background transparency
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header 
      className={cn(
        "fixed top-0 z-50 w-full transition-all duration-300 px-4 sm:px-8 pt-4",
        scrolled ? "translate-y-0" : "translate-y-2"
      )}
    >
      <div 
        className={cn(
          "mx-auto max-w-6xl transition-all duration-300 rounded-2xl border bg-background/60 backdrop-blur-md px-4 sm:px-6",
          scrolled ? "shadow-lg border-border" : "border-transparent"
        )}
      >
        <div className="flex h-14 items-center justify-between gap-4">
          {/* Logo with subtle accent dot */}
          <Link href="/" className="group flex items-center gap-1 font-bold text-xl tracking-tight text-foreground shrink-0">
            Portfolio
            <span className="h-1.5 w-1.5 rounded-full bg-primary transition-all group-hover:scale-150" />
          </Link>

          {/* Desktop Nav - Centered Pill Style */}
          <nav className="hidden md:block absolute left-1/2 -translate-x-1/2">
            <ul className="flex items-center gap-1 bg-secondary/50 p-1 rounded-xl border border-border/50">
              {navLinks.map(({ href, label }) => {
                const isActive = pathname === href;
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      className={cn(
                        "relative px-4 py-1.5 text-sm font-medium transition-all rounded-lg",
                        isActive 
                          ? "text-primary-foreground bg-primary shadow-sm" 
                          : "text-muted-foreground hover:text-foreground hover:bg-accent"
                      )}
                    >
                      {label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Actions */}
          <div className="flex shrink-0 items-center gap-3">
            <div className="hidden sm:block">
              <ThemeToggle />
            </div>
            
            <Link href="/contact" className="hidden sm:block">
              <Button size="sm" className="rounded-xl px-5 group">
                Hire Me
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>

            {/* Mobile Trigger */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden rounded-lg hover:bg-primary/10"
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      <div 
        className={cn(
          "md:hidden absolute top-20 left-4 right-4 z-50 overflow-hidden transition-all duration-300 ease-in-out rounded-3xl border bg-background/95 backdrop-blur-xl shadow-2xl",
          open ? "max-h-[400px] opacity-100 translate-y-0" : "max-h-0 opacity-0 -translate-y-4"
        )}
      >
        <nav className="p-4">
          <ul className="flex flex-col gap-2">
            {navLinks.map(({ href, label }) => {
              const isActive = pathname === href;
              return (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "flex items-center justify-between rounded-2xl px-4 py-4 text-base font-medium transition-colors",
                      isActive ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-accent"
                    )}
                  >
                    {label}
                    {isActive && <div className="h-1.5 w-1.5 rounded-full bg-primary" />}
                  </Link>
                </li>
              );
            })}
            <li className="mt-2 pt-2 border-t border-border/50">
              <Link href="/contact" onClick={() => setOpen(false)}>
                <Button className="w-full rounded-2xl py-6 text-base">
                  Get in Touch
                </Button>
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      {/* Overlay Backdrop */}
      {open && (
        <div 
          className="fixed inset-0 -z-10 bg-background/20 backdrop-blur-sm md:hidden"
          onClick={() => setOpen(false)}
        />
      )}
    </header>
  );
}