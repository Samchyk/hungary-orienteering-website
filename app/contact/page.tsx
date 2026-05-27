import Header from '@/components/header';
import Footer from '@/components/footer';
import Link from 'next/link';
import ContactForm from '@/components/contact-form';
import { Mail, MapPin, Clock } from 'lucide-react';

export const metadata = {
  title: 'Kapcsolat | Hungarytajfutas',
  description:
    'Vedd fel velünk a kapcsolatot. Kérdésed van az orientációs futásról, versenyekről vagy edzésekről? Írj nekünk az alábbi formnyomtatvány segítségével.',
};

export default function ContactPage() {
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
              <h1 className="text-primary mb-6">Kapcsolat</h1>
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p>
                  Van kérdésed az orientációs futásról, egy versenyről vagy az edzésekről?
                  Szeretnél csatlakozni a közösségünkhöz, vagy megosztanád velünk a
                  visszajelzésed? Örömmel hallunk felőled.
                </p>
                <p>
                  Töltsd ki az alábbi formnyomtatványt, vagy írj nekünk közvetlenül emailben.
                  Igyekszünk minden megkeresésre néhány munkanapon belül válaszolni.
                </p>
              </div>
            </div>

            {/* Contact Info Cards */}
            <div className="grid md:grid-cols-3 gap-8 mb-16">
              <div className="p-8 bg-card border border-border">
                <Mail className="text-primary mb-4" size={24} />
                <h3 className="text-lg font-medium text-foreground mb-3">Email</h3>
                <a
                  href="mailto:info@hungarytajfutas.com"
                  className="text-muted-foreground text-sm hover:text-primary transition-colors break-words"
                >
                  info@hungarytajfutas.com
                </a>
              </div>
              <div className="p-8 bg-card border border-border">
                <MapPin className="text-primary mb-4" size={24} />
                <h3 className="text-lg font-medium text-foreground mb-3">Helyszín</h3>
                <p className="text-muted-foreground text-sm">
                  Budapest, Magyarország. Versenyeink és edzéseink az ország erdeiben zajlanak.
                </p>
              </div>
              <div className="p-8 bg-card border border-border">
                <Clock className="text-primary mb-4" size={24} />
                <h3 className="text-lg font-medium text-foreground mb-3">Válaszidő</h3>
                <p className="text-muted-foreground text-sm">
                  Hétköznap, jellemzően 1-3 munkanapon belül válaszolunk az üzenetekre.
                </p>
              </div>
            </div>

            {/* Contact Form Section */}
            <div className="mt-20">
              <div className="mb-12">
                <h2 className="text-2xl font-medium text-foreground mb-4">Írj nekünk</h2>
                <p className="text-muted-foreground">
                  Vedd fel velünk a kapcsolatot az alábbi formnyomtatvány segítségével.
                  Minden mezőt gondosan kitöltve gyorsabban tudunk segíteni.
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
