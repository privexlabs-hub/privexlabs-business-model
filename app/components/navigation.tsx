"use client";

import Link from "next/link";
import { useState } from "react";

export function Navigation() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Minimal scroll effect for the navbar background
  if (typeof window !== "undefined") {
    // eslint-disable-next-line @typescript-eslint/no-empty-function
  }

  const links = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "Solutions", href: "/solutions" },
    { name: "AI Engineering", href: "/ai-engineering" },
    { name: "Pricing", href: "/pricing" },
    { name: "How We Work", href: "/how-we-work" },
    { name: "Portfolio", href: "/portfolio" },
    { name: "Resources", href: "/resources" },
    { name: "Ownership", href: "/ownership" },
    { name: "SLA Framework", href: "/ownership/sla-framework" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 border-b border-brand-800/10 bg-white/80 backdrop-blur-md transition-colors ${scrolled ? "shadow-sm" : ""}`}
      aria-label="Main navigation"
    >
      <div className="container">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Link href="/" className="flex items-center gap-2">
            <span className="rounded-lg bg-accent px-2 py-1 text-xs font-bold text-white tracking-widest uppercase">PL</span>
            <span className="font-bold text-xl tracking-tight text-brand-900">Privex Labs</span>
          </Link>

          <div className="hidden lg:flex items-center gap-8 text-sm font-medium text-brand-700">
            {links.map((l) => (
              <Link
                key={l.name}
                href={l.href}
                className="transition-colors hover:text-accent"
              >
                {l.name}
              </Link>
            ))}
            <Link href="/pricing" className="ml-4 btn-primary">
              Get an Estimate
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <button
              className="btn-ghost hidden lg:inline-flex"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? "Close menu" : "Menu"}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          id="mobile-menu"
          className={`lg:hidden border-t border-brand-800/10 bg-white mt-2 ${open ? "max-height-[400px] opacity-100 mt-6 pb-6" : "max-h-0 opacity-0 overflow-hidden transition-all duration-300"}`}
        >
          <div className="flex flex-col gap-1 py-4">
            {links.map((l) => (
              <Link
                key={l.name}
                href={l.href}
                className="px-4 py-3 block rounded-lg text-brand-700 transition-colors hover:bg-brand-50 hover:text-accent"
                onClick={() => setOpen(false)}
              >
                {l.name}
              </Link>
            ))}
            <div className="px-4 py-4">
              <Link href="/pricing" className="w-full btn-primary">
                Get an Estimate
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-brand-800/10 bg-brand-900 text-brand-100">
      <div className="container py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12 mb-12">
          <div className="col-span-2 md:col-span-1">
            <span className="rounded-lg bg-accent px-2 py-1 text-xs font-bold text-white tracking-widest uppercase inline-block mb-3">PL</span>
            <span className="font-bold text-xl tracking-tight text-white">Privex Labs</span>
            <p className="mt-3 text-sm text-brand-400 max-w-xs leading-relaxed">
              Software & AI engineering for Nigerian, African and international
              businesses. Transparent pricing, honest recurring costs, long-term
              partnership.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white tracking-uppercase mb-6">Services</h4>
            <ul className="space-y-2 text-sm text-brand-400">
              <li><a href="/services" className="hover:text-accent transition-colors">Website Development</a></li>
              <li><a href="/services" className="hover:text-accent transition-colors">Custom Software</a></li>
              <li><a href="/ai-engineering" className="hover:text-accent transition-colors">AI Engineering</a></li>
              <li><a href="/services" className="hover:text-accent transition-colors">Automation</a></li>
              <li><a href="/services" className="hover:text-accent transition-colors">Infrastructure</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white tracking-uppercase mb-6">Company</h4>
            <ul className="space-y-2 text-sm text-brand-400">
              <li><a href="/about" className="hover:text-accent transition-colors">About</a></li>
              <li><a href="/how-we-work" className="hover:text-accent transition-colors">How We Work</a></li>
              <li><a href="/resources" className="hover:text-accent transition-colors">Resources</a></li>
              <li><a href="/ownership" className="hover:text-accent transition-colors">Digital Asset Ownership</a></li>
              <li><a href="/contact" className="hover:text-accent transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white tracking-uppercase mb-6">Legal & Risk</h4>
            <ul className="space-y-2 text-sm text-brand-400">
              <li><a href="#" className="hover:text-accent transition-colors">Data Protection</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Service Agreement</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">SLA Requirements</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Ownership & Licensing</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-brand-800/30 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-brand-500">
          <p>Privex Labs. All estimates are estimates, not guaranteed quotations.</p>
          <p>Recurring costs disclosed up front. No hidden fees.</p>
        </div>
      </div>
    </footer>
  );
}
