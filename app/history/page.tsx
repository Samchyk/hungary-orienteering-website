import Header from '@/components/header';
import Footer from '@/components/footer';
import Link from 'next/link';
import Image from 'next/image';

export default function HistoryPage() {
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
            
            <div className="grid md:grid-cols-3 gap-8 md:gap-10 mb-12">
              <div className="md:col-span-2">
                <h1 className="text-primary mb-6">A tájfutás története</h1>
              </div>
              <div className="relative aspect-video overflow-hidden rounded-lg shadow-lg">
                <Image
                  src="/images/history-heritage.jpg"
                  alt="Tájfutás története"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>

            <div className="space-y-8 text-foreground">
              <section>
                <h2 className="text-2xl font-medium mb-4">Kezdete: 1919</h2>
                <p className="leading-relaxed text-muted-foreground">
                  A tájfutás 1919-ben született Svédországban, amikor egy fegyvergyár 
                  munkahelyieknek egy kalandos versenyt szerveztek. Ezt a sportot aztán 
                  gyorsan Skandinávia egészében elterjednie kezdett és később az egész Európát meghódította.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-medium mb-4">Az 1900-as évek közepén: Világszintre emelkedés</h2>
                <p className="leading-relaxed text-muted-foreground">
                  Az első világbajnokság 1966-ban volt. Ez a verseny megjelent a legjobb 
                  orientációs futók versenyéhez szükséges helyet biztosított. Azóta minden évben 
                  megrendezésre kerül a világbajnokság.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-medium mb-4">Női résztvevők</h2>
                <p className="leading-relaxed text-muted-foreground">
                  A nők az 1960-as évek közepén kezdtek aktívan részt venni az orientációs futásban. 
                  Azóta a női versenyzők egyenlő jogokat kaptak és manapság ugyanolyan elismertséget élveznek, 
                  mint a férfiak.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-medium mb-4">Olimpiai játékok</h2>
                <p className="leading-relaxed text-muted-foreground">
                  Az orientációs futás 1992 óta nyújtási lehetőséget kapott az Olimpiai Játékokra. 
                  Ez a sport fejlődésének és világszerte való elismerésének óriási mérföldköve volt.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-medium mb-4">Magyarország története</h2>
                <p className="leading-relaxed text-muted-foreground">
                  Magyarország az 1970-es évek óta vesz részt az orientációs futásban világversenyeken. 
                  Azóta sok magyar versenyző kiemelkedő eredményeket ért el nemzetközi szinten.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-medium mb-4">Modern érák</h2>
                <p className="leading-relaxed text-muted-foreground">
                  Napjainkban az orientációs futás egy globális sport, amely több millió résztvevőt 
                  inspirál. Az elektronikus technológia és az internetes versenyrendszerek lehetővé teszik, 
                  hogy a sport még közelebb kerüljön az emberekhez.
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
