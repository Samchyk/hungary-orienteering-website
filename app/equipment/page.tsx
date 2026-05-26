import Header from '@/components/header';
import Footer from '@/components/footer';
import Link from 'next/link';
import Image from 'next/image';

export default function EquipmentPage() {
  const equipment = [
    {
      title: 'Sport térkép',
      desc: 'Speciális orientációs futáshoz tervezett térkép szimbólumokkal. Ez az alapvető eszköz.',
      details: 'A térképek 1:10000 vagy 1:5000 léptékű nyomatok, részletes terepinformációval.'
    },
    {
      title: 'Iránytű',
      desc: 'Az orientáció fenntartásához szükséges navigációs eszköz. Alapvető fontosságú.',
      details: 'Jellemzően síklapú iránytű, amely könnyen használható a térképpel.'
    },
    {
      title: 'Futócipő',
      desc: 'Megfelelő tapadású cipő változatos terepen történő futáshoz.',
      details: 'Trail futócipő javasolt az erdős terephez, stabilabb törléshez.'
    },
    {
      title: 'Futó öltözet',
      desc: 'Könnyű, légáteresztő ruha amely mozgathatóvá tesz.',
      details: 'Rövid nadrág és könnyű felső, megfelelő hőszabályozáshoz.'
    },
    {
      title: 'Elektronikus jegyrendszer',
      desc: 'Chip vagy elektronikus eszköz az idő méréshez és pontok regisztrálásához.',
      details: 'Modern versenyeken az elektronikus jegyrendszer az elektronikus chip-et használja.'
    },
    {
      title: 'Fedőruhák',
      desc: 'Esővédelem és szél- / hidegvédelem a rossz időhöz.',
      details: 'Könnyű eső kabát és leggings az esős időhöz ajánlott.'
    },
    {
      title: 'Fejlámpa',
      desc: 'Szükséges az éjszakai versenyek vagy edzések során világítás biztosításához.',
      details: 'LED fejlámpa ajánlott az ideális fényadásért és akkumulátor-tartósságért.'
    },
    {
      title: 'Hátizsák',
      desc: 'Kicsi, könnyű hátizsák az alapvető eszközök szállítására.',
      details: 'Jellemzően 10-15 liter kapacitás, könnyű és kényelmes.'
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <section className="section-spacing">
          <div className="max-w-5xl mx-auto">
            <Link
              href="/"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors mb-8 inline-block"
            >
              ← Vissza
            </Link>
            
            <div className="grid md:grid-cols-3 gap-8 md:gap-10 mb-12 items-start">
              <div className="md:col-span-2">
                <h1 className="text-primary mb-6">Szükséges felszerelés</h1>
                <p className="text-lg text-muted-foreground">
                  Fedezd fel, mit kell tudnod a tájfutáshoz szükséges eszközökről és felszerelésről.
                </p>
              </div>
              <div className="relative aspect-square overflow-hidden rounded-lg shadow-lg">
                <Image
                  src="/images/equipment-gear.jpg"
                  alt="Tájfutás felszerelés"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              {equipment.map((item) => (
                <div key={item.title} className="p-6 bg-card border border-border hover:border-primary transition-colors">
                  <h3 className="text-xl font-medium text-foreground mb-2">{item.title}</h3>
                  <p className="text-muted-foreground mb-3">{item.desc}</p>
                  <p className="text-sm text-muted-foreground italic">{item.details}</p>
                </div>
              ))}
            </div>

            <div className="p-8 bg-muted/30 border border-border">
              <h2 className="text-2xl font-medium text-foreground mb-4">Kezdőknek: Minimális felszerelés</h2>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex gap-3">
                  <span className="text-primary font-semibold">•</span>
                  <span>Sport térkép</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-semibold">•</span>
                  <span>Iránytű</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-semibold">•</span>
                  <span>Futócipő</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-semibold">•</span>
                  <span>Kényelmes ruha</span>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
