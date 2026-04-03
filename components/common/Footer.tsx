"use client";

import Link from "next/link";
import { Github, Facebook, Instagram, Mail, Phone, MapPin } from "lucide-react";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
] as const;

const socialLinks = [
  { 
    href: "https://github.com/petskweek", 
    label: "Github", 
    icon: <Github className="size-4" /> 
  },
  { 
    href: "https://facebook.com/patlamayan", 
    label: "Facebook", 
    icon: <Facebook className="size-4" /> 
  },
  { 
    href: "https://instagram.com/patlamayan", 
    label: "Instagram", 
    icon: <Instagram className="size-4" /> 
  },
] as const;

const contactInfo = [
  { href: "tel:09168291037", label: "09168291037", icon: <Phone className="size-3.5" /> },
  { href: "mailto:aj.boyas3@gmail.com", label: "aj.boyas3@gmail.com", icon: <Mail className="size-3.5" /> },
  { href: "#", label: "Cebu, Philippines", icon: <MapPin className="size-3.5" /> },
] as const;

export function Footer() {
  return (
    <footer className="w-full border-t border-border/40 bg-card/30 backdrop-blur-sm">
      <div className="container mx-auto px-6 py-12 lg:py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          
          {/* Brand & Bio */}
          <div className="space-y-4">
            <Link href="/" className="text-xl font-black tracking-tighter hover:text-primary transition-colors">
              ARGIE<span className="text-primary">.</span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-[240px]">
              3rd Year BSIT student building digital experiences with a focus on UI/UX and modern web tech.
            </p>
            <div className="flex gap-3">
              {socialLinks.map(({ href, icon, label }) => (
                <Link
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-xl bg-secondary/50 text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-all"
                  aria-label={label}
                >
                  {icon}
                </Link>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-6 text-xs font-black uppercase tracking-[0.2em] text-foreground/70">Navigation</h3>
            <ul className="space-y-3">
              {quickLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-muted-foreground transition-all hover:text-primary hover:pl-1"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials - Expanded */}
          <div>
            <h3 className="mb-6 text-xs font-black uppercase tracking-[0.2em] text-foreground/70">Connect</h3>
            <ul className="space-y-3">
              {socialLinks.map(({ href, label }) => (
                <li key={label}>
                  <Link
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground transition-all hover:text-primary"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="mb-6 text-xs font-black uppercase tracking-[0.2em] text-foreground/70">Contact</h3>
            <ul className="space-y-4">
              {contactInfo.map(({ href, label, icon }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="flex items-center gap-3 text-sm text-muted-foreground group transition-colors hover:text-foreground"
                  >
                    <span className="text-primary/60 group-hover:text-primary transition-colors">
                      {icon}
                    </span>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-border/20 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[11px] font-medium text-muted-foreground uppercase tracking-widest">
            © {new Date().getFullYear()} Argie D. Antipala. All rights reserved.
          </p>
          <div className="flex gap-6 text-[11px] font-bold uppercase tracking-widest text-muted-foreground/40">
            <Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-primary transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}