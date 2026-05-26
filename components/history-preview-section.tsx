'use client';

import Link from 'next/link';
import Image from 'next/image';

export default function HistoryPreviewSection() {
  return (
    <section className="section-spacing bg-primary/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <div className="relative aspect-square overflow-hidden rounded-lg shadow-lg">
            <Image
              src="/images/history-heritage.jpg"
              alt="Tájfutás története"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <h2 className="text-primary mb-6">A tájfutás története</h2>
            <p className="text-lg text-muted-foreground mb-6">
              Fedezd fel, hogyan alakult ki a tájfutás Svédországból egy világszinten elismert sportág. Ismerj meg történelmi pillanatokat és meghatározó éveket.
            </p>
            <Link
              href="/history"
              className="inline-block px-8 py-3 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-medium"
            >
              Olvass a történelemről
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
