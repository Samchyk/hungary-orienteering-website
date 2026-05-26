'use client';

import Link from 'next/link';
import Image from 'next/image';

const types = [
  { name: 'Sprint', desc: 'Rövid, intenzív verseny a városban vagy közeli terepen.' },
  { name: 'Középtáv', desc: 'Kiegyensúlyozott verseny távolság és nehézség között.' },
  { name: 'Hosszú táv', desc: 'Végigszaladni az erőnlétednek megfelelő hosszú úton.' },
  { name: 'Váltóverseny', desc: 'Csapatverseny ahol mindegyik tag egy szakaszt fut.' },
  { name: 'Éjszakai futás', desc: 'Sötétben futás fejlámpa segítségével a kihívás fokozásához.' },
  { name: 'Navi-rajt', desc: 'Csapatverseny ahol az útvonalat közösen kell felfedezni.' },
];

export default function TypesSection() {
  return (
    <section className="section-spacing">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center mb-12">
          <div>
            <h2 className="text-primary mb-6">Verseny típusok</h2>
            <p className="text-lg text-muted-foreground">
              A tájfutásnak sokféle formája van a különböző szintekhez és igényekhez.
            </p>
          </div>
          <div className="relative aspect-video overflow-hidden rounded-lg shadow-lg">
            <Image
              src="/images/competition-types.jpg"
              alt="Verseny típusok"
              fill
              className="object-cover"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {types.map((type) => (
            <div key={type.name} className="p-8 bg-card border border-border hover:border-primary hover:shadow-lg transition-all duration-300">
              <h3 className="text-lg font-medium text-foreground mb-3">{type.name}</h3>
              <p className="text-muted-foreground">{type.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/types"
            className="inline-block px-8 py-3 border-2 border-primary text-primary hover:bg-primary/5 transition-colors font-medium"
          >
            Összes típus megtekintése
          </Link>
        </div>
      </div>
    </section>
  );
}
