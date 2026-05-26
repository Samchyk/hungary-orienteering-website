'use client';

import Link from 'next/link';
import Image from 'next/image';

export default function HeroSection() {
  return (
    <section className="section-spacing relative overflow-hidden">
      <div className="relative max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Left Content - Asymmetric */}
          <div className="order-2 md:order-1">
            <h1 className="text-primary mb-6">
              Fedezd fel az orientációs futás világát
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              A tájfutás az egyik legfasználóbb és legdinamikusabb sportág. Térképolvasás, navigáció és fizikai kihívás az erdő közepén.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/fundamentals"
                className="px-8 py-3 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-medium text-center"
              >
                Kezdj el tanulni
              </Link>
              <Link
                href="/blog"
                className="px-8 py-3 border-2 border-primary text-primary hover:bg-primary/5 transition-colors font-medium text-center"
              >
                Olvasd a blogunkat
              </Link>
            </div>
          </div>

          {/* Right Visual - Image */}
          <div className="order-1 md:order-2">
            <div className="relative aspect-square overflow-hidden rounded-lg shadow-lg">
              <Image
                src="/images/hero-orienteering.jpg"
                alt="Orientációs futás verseny"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
