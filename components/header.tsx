'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: 'Alapok', href: '/fundamentals' },
    { label: 'Történelem', href: '/history' },
    { label: 'Típusok', href: '/types' },
    { label: 'Szabályok', href: '/rules' },
    { label: 'Felszerelés', href: '/equipment' },
    { label: 'Tények', href: '/facts' },
    { label: 'Blog', href: '/blog' },
    { label: 'Rólunk', href: '/about' },
  ];

  return (
    <header className="border-b border-border bg-background sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-6 md:py-8">
        <div className="flex items-start justify-between">
          {/* Logo/Brand */}
          <Link href="/" className="group">
            <div className="flex flex-col gap-1">
              <div className="text-3xl md:text-4xl font-light tracking-tight text-foreground group-hover:text-primary transition-colors">
                Hungarytajfutas
              </div>
              <div className="text-xs md:text-sm text-muted-foreground tracking-widest">
                Tájfutás
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-end gap-8 lg:gap-12">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-foreground hover:text-primary transition-colors pb-1 border-b-2 border-transparent hover:border-primary"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 -mr-2 text-foreground hover:text-primary transition-colors"
            aria-label="Menü"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden mt-6 space-y-4 border-t border-border pt-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="block text-sm text-foreground hover:text-primary transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </nav>

      {/* Decorative line */}
      <div className="h-px bg-gradient-to-r from-transparent via-primary to-transparent opacity-30" />
    </header>
  );
}
