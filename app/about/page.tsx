import Header from '@/components/header';
import Footer from '@/components/footer';
import Link from 'next/link';
import ContactForm from '@/components/contact-form';

export default function AboutPage() {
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

            <div className="mb-16">
              <h1 className="text-primary mb-6">Rólunk</h1>
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p>
                  Szeretettel üdvözlünk a Hungarytajfutas közösségében. Mi egy szenvedélyes 
                  csoport vagyunk, akik elkötelezettük az orientációs futás népszerűsítésében és fejlesztésében 
                  Magyarországon.
                </p>
                <p>
                  Az orientációs futás nem csupán egy sport, hanem egy kaland. Ez az, amit szeretünk 
                  megosztani. Szeretnénk inspirálni az embereket arra, hogy felfedezzék az erdők szépségét, 
                  fejlesszék a navigációs készségeiket és egy baráti közösség részei legyenek.
                </p>
                <p>
                  Ezt a weboldalt azért hoztuk létre, hogy információt, tanácsokat és támogatást nyújtsunk 
                  mindenkinek, aki érdeklődik az orientációs futás iránt. Legyen szó kezdőről vagy 
                  tapasztalt versenyzőről, itt találod meg, amit keresel.
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-16">
              <div className="p-8 bg-card border border-border">
                <h3 className="text-lg font-medium text-foreground mb-3">Missziónk</h3>
                <p className="text-muted-foreground text-sm">
                  Az orientációs futás népszerűsítése és fejlesztése, valamint az inkluzív közösség 
                  kialakítása mindenki számára.
                </p>
              </div>
              <div className="p-8 bg-card border border-border">
                <h3 className="text-lg font-medium text-foreground mb-3">Vízió</h3>
                <p className="text-muted-foreground text-sm">
                  Magyarország legfontosabb orientációs futó közössége lenni, amely ösztönzi a 
                  sportág fejlődését és a versenyzők tehetségét.
                </p>
              </div>
              <div className="p-8 bg-card border border-border">
                <h3 className="text-lg font-medium text-foreground mb-3">Értékeink</h3>
                <p className="text-muted-foreground text-sm">
                  Szenvedély, integritás, közösség és fenntarthatóság. Ezek az értékek vezetik 
                  munkánkat minden nap.
                </p>
              </div>
            </div>

            <div className="mb-16 p-8 bg-muted/30 border border-border">
              <h2 className="text-2xl font-medium text-foreground mb-4">Közösségünk</h2>
              <p className="text-muted-foreground leading-relaxed">
                Az orientációs futás közösség az egyik legbarátságosabb és leginkluzívabb sportközösség. 
                Függetlenül az életkortól, szintről vagy tapasztalattól, mindenki üdvözlendő. 
                Csatlakozz hozzánk az erdőben!
              </p>
            </div>

            {/* Contact Form Section */}
            <div className="mt-20">
              <div className="mb-12">
                <h2 className="text-2xl font-medium text-foreground mb-4">Kapcsolat</h2>
                <p className="text-muted-foreground">
                  Van kérdésed? Szeretnél csatlakozni? Vagy szeretnéd megosztani a visszajelzésed? 
                  Vedd fel velünk a kapcsolatot az alábbi formnyomtatvány segítségével.
                </p>
              </div>

              <div className="p-8 bg-card border border-border">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
