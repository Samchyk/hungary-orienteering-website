'use client';

import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background mt-24 md:mt-32 lg:mt-40">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="text-2xl font-light tracking-tight mb-4">tájfutás</div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Fedezd fel az orientációs futást. Térképolvasás, navigáció és verseny az erdőben.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold tracking-widest mb-4 text-foreground">LINKEK</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/fundamentals" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Alapok
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Rólunk
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Kapcsolat
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-sm font-semibold tracking-widest mb-4 text-foreground">JOGSZABÁLYOK</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/privacy" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Adatvédelmi szabályzat
                </Link>
              </li>
              <li>
                <Link href="/cookies" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Süti szabályzat
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-border mb-8" />

        {/* Copyright */}
        <div className="text-center text-xs text-muted-foreground">
          © {currentYear} Hungarytajfutas. contact@hungarytajfutas.com.
        </div>
      </div>
    </footer>
  );
}
