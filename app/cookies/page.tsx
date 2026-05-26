import Header from '@/components/header';
import Footer from '@/components/footer';
import Link from 'next/link';

export default function CookiesPage() {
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

            <h1 className="text-primary mb-8">Süti szabályzat</h1>

            <div className="space-y-8 text-foreground">
              <section>
                <h2 className="text-2xl font-medium mb-4">Mi az a süti?</h2>
                <p className="text-muted-foreground leading-relaxed">
                  A süti apró szövegfájl, amely a böngésző által tárolódik az Ön számítógépén, 
                  táblagépén vagy okostelefonján. A sütik segítségünkre lehetnek a felhasználói 
                  élmény javítására és az oldalak megfelelő működésére.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-medium mb-4">Milyen sütik használunk?</h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-medium text-foreground mb-2">Szükséges sütik</h3>
                    <p className="text-muted-foreground">
                      Ezek a sütik a weboldal alapvető funkcióinak működéséhez szükségesek, 
                      mint például a navigáció és az oldal biztonságos hozzáférése.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-foreground mb-2">Teljesítménysütik</h3>
                    <p className="text-muted-foreground">
                      Ezek segítségünkre lehetnek az oldal teljesítményének nyomon követésére 
                      és az oldalak betöltési sebességének javítására.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-foreground mb-2">Funkcionális sütik</h3>
                    <p className="text-muted-foreground">
                      Ezek a sütik megjegyzik az Ön beállításait és preferenciáit a jobb 
                      felhasználói élmény érdekében.
                    </p>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-medium mb-4">Sütik kontrol</h2>
                <p className="text-muted-foreground leading-relaxed">
                  A legtöbb böngészőben kontrollálhatod a sütikkel kapcsolatos beállításokat. 
                  Lehetőség van a sütik elfogadásának vagy elutasításának. Azonban vegyük 
                  figyelembe, hogy egyes sütik nélkül az oldal nem fog megfelelően működni.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-medium mb-4">Harmadik felek sütija</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Az oldalunk harmadik felektől származó sütikből is felhasználhat, mint például 
                  analitikai eszközök. Ezekről harmadik felek adatvédelmi szabályzata regelezi.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-medium mb-4">Sütik módosítása</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Az Ön böngészőjében módosíthatod a sütikkel kapcsolatos beállításokat. 
                  Az alábbi közös böngészőkben találod meg az instrukciót:
                </p>
                <ul className="space-y-2 text-muted-foreground ml-4 mt-3">
                  <li>• Google Chrome: Beállítások → Adatvédelem és biztonság → Sütik</li>
                  <li>• Mozilla Firefox: Beállítások → Adatvédelem és biztonság → Sütik</li>
                  <li>• Microsoft Edge: Beállítások → Adatvédelem → Sütik</li>
                  <li>• Apple Safari: Előnyben → Adatvédelem → Sütik</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-medium mb-4">Kapcsolat</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Ha kérdésed van a súti szabályzattal kapcsolatban, kérjük, 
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
