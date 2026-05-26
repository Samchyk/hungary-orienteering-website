import Header from '@/components/header';
import Footer from '@/components/footer';
import Link from 'next/link';

export default function RulesPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <section className="section-spacing">
          <div className="max-w-3xl mx-auto">
            <Link
              href="/"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors mb-8 inline-block"
            >
              ← Vissza
            </Link>
            <h1 className="text-primary mb-8">Szabályok és távolságok</h1>

            <div className="space-y-10">
              <section>
                <h2 className="text-2xl font-medium mb-4 text-foreground">Alapszabályok</h2>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex gap-3">
                    <span className="text-primary font-semibold">•</span>
                    <span>A versenyzőnek a térképet és az iránytűt kell használnia a kontrolpontok megtalálásához.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-primary font-semibold">•</span>
                    <span>Minden kontrolpont meg kell dotálódjon az elektronikus vagy papír jegyrendszerrel.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-primary font-semibold">•</span>
                    <span>A versenyzőknek be kell tartaniuk a terep- és biztonsági szabályokat.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-primary font-semibold">•</span>
                    <span>Tilos az egyéb segítséget igénybe venni az útvonal meghatározásában.</span>
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-medium mb-4 text-foreground">Verseny távolságok</h2>
                <div className="space-y-4">
                  <div className="p-6 bg-card border border-border">
                    <h3 className="font-medium text-foreground mb-2">Gyerekek (6-12 év)</h3>
                    <p className="text-muted-foreground">2-4 km, körülbelül 15-30 perc alatt</p>
                  </div>
                  <div className="p-6 bg-card border border-border">
                    <h3 className="font-medium text-foreground mb-2">Ifjúsági (13-20 év)</h3>
                    <p className="text-muted-foreground">5-8 km, körülbelül 30-60 perc alatt</p>
                  </div>
                  <div className="p-6 bg-card border border-border">
                    <h3 className="font-medium text-foreground mb-2">Felnőtt (21 év felett)</h3>
                    <p className="text-muted-foreground">8-15 km, körülbelül 45-120 perc alatt</p>
                  </div>
                  <div className="p-6 bg-card border border-border">
                    <h3 className="font-medium text-foreground mb-2">Szenior (35 év felett)</h3>
                    <p className="text-muted-foreground">6-12 km, kornak megfelelő távolságok</p>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-medium mb-4 text-foreground">Felszerelés követelmények</h2>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex gap-3">
                    <span className="text-primary font-semibold">•</span>
                    <span>Sport terep térkép (orientációs futáshoz speciálisan tervezett)</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-primary font-semibold">•</span>
                    <span>Iránytű vagy más navigációs eszköz</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-primary font-semibold">•</span>
                    <span>Megfelelő futócipő és ruha a terephez</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-primary font-semibold">•</span>
                    <span>Elektronikus chip vagy versenynyomkövetési rendszer</span>
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-medium mb-4 text-foreground">Biztonsági szabályok</h2>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex gap-3">
                    <span className="text-primary font-semibold">•</span>
                    <span>Terepből való kijáratás engedélyezett terep irányába</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-primary font-semibold">•</span>
                    <span>Tilos az alvás vagy jelentős pihenés a verseny alatt</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-primary font-semibold">•</span>
                    <span>Tilos a terep rongálása vagy hulladék hagyása</span>
                  </li>
                </ul>
              </section>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
