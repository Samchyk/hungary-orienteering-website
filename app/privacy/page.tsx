import Header from '@/components/header';
import Footer from '@/components/footer';
import Link from 'next/link';

export default function PrivacyPage() {
  const currentYear = new Date().getFullYear();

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

            <h1 className="text-primary mb-8">Adatvédelmi szabályzat</h1>

            <div className="space-y-8 text-foreground">
              <section>
                <h2 className="text-2xl font-medium mb-4">Bevezetés</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Köszönjük, hogy felkerested a Hungarytajfutas weboldalt. Az Ön adatainak 
                  védelme számunkra nagyon fontos. Ez az adatvédelmi szabályzat leírja, hogyan 
                  gyűjtjük, használjuk és védelmezzük a személyes adatait.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-medium mb-4">Gyűjtött adatok</h2>
                <p className="text-muted-foreground leading-relaxed mb-3">
                  A kapcsolatformnyomtatvány kitöltésekor az alábbi információkat gyűjtjük:
                </p>
                <ul className="space-y-2 text-muted-foreground ml-4">
                  <li>• Név</li>
                  <li>• Email cím</li>
                  <li>• Üzenet tartalma</li>
                  <li>• Megnevezett téma</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-medium mb-4">Az adatok felhasználása</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Az Ön személyes adatait csak az alábbi célokra használjuk:
                </p>
                <ul className="space-y-2 text-muted-foreground ml-4 mt-3">
                  <li>• Az Ön kérdéseire való válaszadás</li>
                  <li>• Kapcsolatfelvétel az Önnel</li>
                  <li>• A weboldal javítása és fejlesztése</li>
                  <li>• Jogszabályi követelmények teljesítése</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-medium mb-4">Adatbiztonság</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Az Ön adatainak biztonsága számunkra prioritás. Az HTTPS titkosítást használunk 
                  az adatok biztonságos továbbításához. A személyes adatok biztonságos szerveren 
                  tárolódnak.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-medium mb-4">Harmadik felek</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Nem adjuk el vagy nem osztjuk meg személyes adatait harmadik felekkel, kivéve 
                  ha jogszabályi kötelezettségünk van, vagy ha az Ön beleegyezésével ezt teszszük.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-medium mb-4">Sütik</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Weboldal sütit használ a felhasználói élmény javítása érdekében. A sütik apró 
                  szövegfájlok, amelyeket a böngésző tárol. Olvasd meg az adatvédelmi szabályzatunkat 
                  a sütikkel kapcsolatos bővebb információkért.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-medium mb-4">Az Ön jogai</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Jogod van az alábbi információkhoz hozzáférni és módosítani:
                </p>
                <ul className="space-y-2 text-muted-foreground ml-4 mt-3">
                  <li>• Az Ön személyes adatai</li>
                  <li>• Az adatok törlése</li>
                  <li>• Az adatok felhasználásánakellenesség</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-medium mb-4">Kapcsolat</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Ha kérdésed van az adatvédelmi szabályzattal kapcsolatban, kérjük, 
                  <Link href="/about" className="text-primary hover:underline"> vedd fel velünk a kapcsolatot</Link>.
                </p>
              </section>

              <section className="pt-8 border-t border-border">
                <p className="text-sm text-muted-foreground">
                  Utolsó frissítés: {currentYear}. március
                </p>
              </section>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
