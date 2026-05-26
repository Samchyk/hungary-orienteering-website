import Header from '@/components/header';
import Footer from '@/components/footer';
import Link from 'next/link';

export default function TypesPage() {
  const types = [
    {
      name: 'Sprint',
      distance: '3-5 km',
      time: '15-30 perc',
      desc: 'Rövid, intenzív verseny a városban vagy közeli terepen. Magas tempó, gyors döntéshozatal szükséges.'
    },
    {
      name: 'Középtáv',
      distance: '6-10 km',
      time: '30-60 perc',
      desc: 'Kiegyensúlyozott verseny távolság és nehézség között. Az orientációs futás klasszikus formája.'
    },
    {
      name: 'Hosszú táv',
      distance: '12-25 km',
      time: '60-180 perc',
      desc: 'Hosszú távolságok futása az erőnlét és kitartás maximális megpróbáltatása.'
    },
    {
      name: 'Váltóverseny',
      distance: 'Csapatonként eltérő',
      time: 'Csapatonként eltérő',
      desc: 'Csapatverseny ahol mindegyik tag egy szakaszt fut. Csapatszellem és koordináció szükséges.'
    },
    {
      name: 'Éjszakai futás',
      distance: 'Eltérő',
      time: 'Eltérő',
      desc: 'Sötétben futás fejlámpa segítségével a kihívás fokozásához és a szórakozás érdekében.'
    },
    {
      name: 'Navi-rajt',
      distance: 'Eltérő',
      time: 'Eltérő',
      desc: 'Csapatverseny ahol az útvonalat közösen kell felfedezni és megoldani a rejtvényeket.'
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <section className="section-spacing">
          <div className="max-w-4xl mx-auto">
            <Link
              href="/"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors mb-8 inline-block"
            >
              ← Vissza
            </Link>
            <h1 className="text-primary mb-6">Orientációs futás típusok</h1>
            <p className="text-lg text-muted-foreground mb-12">
              A tájfutásnak sokféle formája van a különböző szintekhez és igényekhez.
            </p>

            <div className="space-y-8">
              {types.map((type) => (
                <div key={type.name} className="p-8 bg-card border border-border">
                  <h2 className="text-2xl font-medium text-foreground mb-4">{type.name}</h2>
                  <div className="grid md:grid-cols-3 gap-6 mb-4">
                    <div>
                      <p className="text-xs text-muted-foreground font-semibold mb-1">TÁVOLSÁG</p>
                      <p className="text-foreground">{type.distance}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground font-semibold mb-1">IDŐ</p>
                      <p className="text-foreground">{type.time}</p>
                    </div>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    {type.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
