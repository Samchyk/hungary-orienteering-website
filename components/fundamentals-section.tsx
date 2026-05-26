'use client';

import Link from 'next/link';

const fundamentals = [
  { title: 'Térképolvasás', desc: 'Megtanulni olvasni a sport térképeket', href: '/fundamentals/map-reading' },
  { title: 'Iránytű használat', desc: 'Az iránytű helyes alkalmazása a navigációban', href: '/fundamentals/compass-work' },
  { title: 'Erdőnavigáció', desc: 'Navigálás a terepen és az erdőben', href: '/fundamentals/forest-navigation' },
  { title: 'Útvonal kiválasztás', desc: 'Stratégia az optimális útvonal megtalálásához', href: '/fundamentals/route-selection' },
  { title: 'Sebesség stratégia', desc: 'Futás és navigáció egyensúlya', href: '/fundamentals/speed-strategy' },
  { title: 'Edzésgyakorlatok', desc: 'Haladás fejlesztő gyakorlatok', href: '/fundamentals/training-exercises' },
  { title: 'Versenyfelkészülés', desc: 'Hogyan készülj fel a versenyre', href: '/fundamentals/race-preparation' },
  { title: 'Kitartás fejlesztés', desc: 'Fizikai és mentális edzés', href: '/fundamentals/endurance-development' },
];

export default function FundamentalsSection() {
  return (
    <section className="section-spacing bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h2 className="text-primary">Az alapok</h2>
          <p className="text-lg text-muted-foreground mt-4">
            Tanulj meg minden szükséges készséget az orientációs futáshoz. Kezdd az alapokkal.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {fundamentals.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group p-6 bg-card border border-border hover:border-primary hover:bg-primary/5 transition-all duration-300 organic-curve"
            >
              <h3 className="font-medium text-foreground mb-2 group-hover:text-primary transition-colors">
                {item.title}
              </h3>
              <p className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                {item.desc}
              </p>
            </Link>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/fundamentals"
            className="inline-block px-8 py-3 border-2 border-primary text-primary hover:bg-primary/5 transition-colors font-medium"
          >
            Összes alapok megtekintése
          </Link>
        </div>
      </div>
    </section>
  );
}
