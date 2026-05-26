import Header from '@/components/header';
import Footer from '@/components/footer';
import Link from 'next/link';

export default function FactsPage() {
  const facts = [
    {
      title: 'A tájfutás születése',
      content: 'A tájfutás 1919-ben lett szervezett sport Svédországban, és azóta világszerte népszerű.'
    },
    {
      title: 'Világbajnokság',
      content: 'A világbajnokság 1966 óta kerül megrendezésre, és ez az egyik legrangosabb orientációs futó verseny.'
    },
    {
      title: 'Női részvétel',
      content: 'A nők az 1960-as évektől kezdve aktívan részt vesznek a sportban egyenlő jogokkal.'
    },
    {
      title: 'Olimpiai játékok',
      content: 'Az olimpiai játékok 1992 óta tartalmazzák az orientációs futást, ami a sport fő mérföldköve.'
    },
    {
      title: 'Magyarország',
      content: 'Magyarország az 1970-es évektől világversenyeken vesz részt és sok sikeres versenyző származott az országból.'
    },
    {
      title: 'Mentális és fizikai kihívás',
      content: 'A sport mind fizikai, mind mentális kitartást igényel, ami a versenyezőket teljes fejlődésre ösztönzi.'
    },
    {
      title: 'Térképek szimbólumrendszere',
      content: 'Az orientációs futás térképei nemzetközi szabvány szimbólumrendszert használnak, ami az egész világon azonos.'
    },
    {
      title: 'Terepek sokfélesége',
      content: 'Az orientációs futás versenyeket lehet rendezni erdőkben, városokban, parkokban és hegységekben.'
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
            <h1 className="text-primary mb-6">Érdekes tények a tájfutásról</h1>

            <div className="grid md:grid-cols-2 gap-8">
              {facts.map((fact, idx) => (
                <div key={idx} className="p-6 bg-muted/30 border border-border">
                  <h3 className="text-lg font-medium text-foreground mb-3">{fact.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{fact.content}</p>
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
