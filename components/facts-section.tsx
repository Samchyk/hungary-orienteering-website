'use client';

const facts = [
  'A tájfutás 1919-ben lett szervezett sport Svédországban.',
  'A világbajnokság 1966 óta kerül megrendezésre évente.',
  'A nők az 1960-as évektől kezdve aktívan részt vesznek a sportban.',
  'Az olimpiai játékok 1992 óta tartalmazzák az orientációs futást.',
  'Magyarország az 1970-es évektől világversenyeken vesz részt.',
  'A sport mind fizikai, mind mentális kitartást igényel.',
];

export default function FactsSection() {
  return (
    <section className="section-spacing">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-primary mb-12">Érdekes tények</h2>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          {facts.map((fact, index) => (
            <div key={index} className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary/20 text-primary font-light text-xl">
                  {index + 1}
                </div>
              </div>
              <div>
                <p className="text-foreground leading-relaxed">{fact}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
