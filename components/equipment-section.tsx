'use client';

import Link from 'next/link';
import Image from 'next/image';

const equipment = [
  { title: 'Futó öltözet', desc: 'Könnyű, légáteresztő ruha amely mozgathatóvá tesz.' },
  { title: 'Sport térképek', desc: 'Speciális orientációs futáshoz tervezett térképek szimbólumokkal.' },
  { title: 'Iránytű', desc: 'Alapvető navigációs eszköz a térkép használatához.' },
  { title: 'Futócipő', desc: 'Megfelelő tapadású cipő változatos terepen történő futáshoz.' },
  { title: 'Csip olvasó', desc: 'Elektronikus eszköz az idő méréshez és pontok regisztrálásához.' },
  { title: 'Fejlámpa', desc: 'Éjszakai versenyekhez vagy edzésekhez szükséges fény.' },
];

export default function EquipmentSection() {
  return (
    <section className="section-spacing bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center mb-12">
          <div className="relative aspect-square overflow-hidden rounded-lg shadow-lg">
            <Image
              src="/images/equipment-gear.jpg"
              alt="Tájfutás felszerelés"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <h2 className="text-primary mb-6">Szükséges felszerelés</h2>
            <p className="text-lg text-muted-foreground">
              Fedezd fel, mit kell tudnod a tájfutáshoz szükséges eszközökről.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {equipment.map((item) => (
            <div key={item.title} className="p-6 bg-card border border-border hover:bg-primary/5 transition-colors">
              <h3 className="font-medium text-foreground mb-3">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/equipment"
            className="inline-block px-8 py-3 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-medium"
          >
            Részletes felszerelés útmutató
          </Link>
        </div>
      </div>
    </section>
  );
}
