import Header from '@/components/header';
import Footer from '@/components/footer';
import Link from 'next/link';
import Image from 'next/image';

const fundamentals = [
  { 
    title: 'Térképolvasás', 
    slug: 'map-reading',
    desc: 'Megtanulni olvasni a sport térképeket és azok szimbólumait.',
    image: '/images/map-reading.jpg',
    content: `
## Térképolvasás alapjai

A sport orienteering térképei speciális szimbólumokkal készülnek, amelyek a terepet reprezentálják és segítik a navegációt.

### Alapvető szimbólumok

- **Fekete vonalak**: Utak és ösvények
- **Zöld**: Erdő és vegetáció
- **Kék**: Víz (folyók, tavak, csatornák)
- **Barna**: Domborzat és szintvonalak
- **Szürke**: Szikla és sziklafelszín

### Térképolvasás gyakorlatok

1. Kezdj az egyszerű térképekkel
2. Gyakorolj az alapvető szimbólumok azonosítása
3. Fokozatosan haladj az összetettebb térképekhez
4. Gyakorolj a térképet forgassál

### Tippek

- A térkép tájolása a nagyobb pontosságért
- Figyelj az összes részletre
- Ne hagyj ki semmit a térképről
    `
  },
  { 
    title: 'Iránytű használat', 
    slug: 'compass-work',
    desc: 'Az iránytű helyes alkalmazása a térképpel való navigációban.',
    image: '/images/compass-work.jpg',
    content: `
## Iránytű használat

Az iránytű az egyik legfontosabb eszköz az orientációs futásban. Helyes használata létfontosságú.

### Az iránytű részei

1. **Tábla**: A térkép alatt marad
2. **Lencse**: A forgó részben van
3. **Nyíl**: Mutatja az északi irányát
4. **Gyűrű**: A fokokat mutatja

### Alapvető lépések

1. Helyezd az iránytűt a térképre
2. Jelöld meg a célt és a jelenlegi helyzeted
3. Forgasd az iránytűt úgy, hogy a nyil az észak felé mutasson
4. Forgasd a térképet az iránytűvel való összhangba

### Gyakorlatok

- Térképtájolás
- Irányvektor meghatározása
- Távolság mérése
    `
  },
  { 
    title: 'Erdő navigáció', 
    slug: 'forest-navigation',
    desc: 'Navigálás a terepen és az erdőben az orientációs futás során.',
    image: '/images/forest-navigation.jpg',
    content: `
## Erdő navigáció

Az erdőben való navigáció speciális készségek és tapasztalat szükséglettel jár.

### Alapelvek

1. **Orientálj el magad**: Folyamatosan figyelj az irányodra
2. **Kövesd a terepvonalakat**: Egyenes vonalak követése helyett
3. **Figyelj az útvonalakra**: Ösvények, potok, erózióvonalak
4. **Ellenőrizz a térképen**: Rendszeres ellenőrzés szükséges

### Erdő jellemzők

- **Sűrű erdő**: Nehéz terep, lassú haladás
- **Ritka erdő**: Könnyebb terep, gyorsabb haladás
- **Tisztások**: Nyilt terület, könnyű orientáció

### Tippek

- Ne rohanjon vakon
- Figyelj az összes jelekre
- Építs fel egy mentális modellt a terepről
    `
  },
  { 
    title: 'Útvonal kiválasztás', 
    slug: 'route-selection',
    desc: 'Stratégia az optimális útvonal megtalálásához a verseny során.',
    image: '/images/competition-types.jpg',
    content: `
## Útvonal kiválasztás

Az optimális útvonal választása a verseny kulcsa. Nem mindig a legrövidebb út a legjobb.

### Útvonal típusai

1. **Legrövidebb**: Közvetlen vonal a csapatok között
2. **Leggyorsabb**: Könnyebb terepeket követve
3. **Legbiztonságosabb**: Könnyű orientációt biztosítva
4. **Kombinált**: A három faktor figyelembevételével

### Útvonal tervezés

1. Tanulmányozd a térképet
2. Jelöld meg a lehetséges útvonalakat
3. Értékeld az egyes útvonalakat
4. Válassz az optimálisat

### Gyakorlatok

- Térképolvasás gyakorlat
- Útvonal elemzés
- Tempó kalkulus
    `
  },
  { 
    title: 'Sebesség stratégia', 
    slug: 'speed-strategy',
    desc: 'Az egyensúly megtalálása futás sebessége és navigációs pontossága között.',
    image: '/images/training-preparation.jpg',
    content: `
## Sebesség stratégia

Az orientációs futásban a sebesség és a pontosság egyensúlya kulcsfontosságú.

### Tempó típusai

1. **Sprint tempo**: Maximális sebesség, kockázat a hibákkal
2. **Verseny tempo**: Kiegyensúlyozott sebesség és pontosság
3. **Kontroll tempo**: Lassabb, de nagyon pontos
4. **Recovery tempo**: Helyreállítás az előző tempó után

### Tempó meghatározása

- Az erő és kitartás szintjétől függ
- A terep nehézségétől függ
- Az útvonal komplexitásától függ

### Stratégia

- Kezdj Conservation tempóban
- Fokozatosan növeld a sebességet
- Figyel az orientációra
    `
  },
  { 
    title: 'Edzésgyakorlatok', 
    slug: 'training-exercises',
    desc: 'Specifikus gyakorlatok a fejlődés elősegítéséhez.',
    image: '/images/forest-navigation.jpg',
    content: `
## Edzésgyakorlatok

Az orientációs futásban való fejlődéshez szükséges rendszeres és tervezett edzés.

### Edzési típusok

1. **Technika edzés**: Térképolvasás és navigáció
2. **Sebességedzés**: Sprint és intervallum edzés
3. **Állóképesség**: Hosszú távolságok futása
4. **Erőedzés**: Fizikai erő fejlesztése

### Konkrét gyakorlatok

- **Térképolvasás gyakorlat**: Különböző térképeken gyakorolni
- **Terep futás**: Erdőben való futás
- **Technika verseny**: Kontrolálható verseny
- **Intervallum edzés**: Magas és alacsony intenzitás váltakozása

### Edzés ütemezése

- 3 nap hetente kezdetnek
- Fokozatosan növeld a gyakorlat számát
- Szánj időt a pihenésre
    `
  },
  { 
    title: 'Versenyfelkészülés', 
    slug: 'race-preparation',
    desc: 'Hogyan készülj fel egy versenyhez mindent szem előtt tartva.',
    image: '/images/race-finish.jpg',
    content: `
## Versenyfelkészülés

A megfelelő felkészülés a verseny sikeré sének alapja.

### Felkészülés fázisai

1. **Hosszú felkészülés**: 8-12 hét előtte
2. **Közép felkészülés**: 4-8 hét előtte
3. **Közeli felkészülés**: 1-2 hét előtte
4. **Végső felkészülés**: Az utolsó napok

### Felkészülés elemei

- **Fizikai edzés**: Futás, erő, kitartás
- **Technikai edzés**: Térképolvasás, navigáció
- **Mentális felkészülés**: Vizualizáció, önbizalom
- **Felszerelés**: Tesztelés és ellenőrzés

### Verseny előtti nap

- Nyugodt edzés vagy pihenés
- Alapos felszerelés ellenőrzése
- Korai alvás
- Reggelit rendesen fogyasztás
    `
  },
  { 
    title: 'Kitartás fejlesztés', 
    slug: 'endurance-development',
    desc: 'Fizikai és mentális kitartás fejlesztésének technikái.',
    image: '/images/training-preparation.jpg',
    content: `
## Kitartás fejlesztés

A kitartás fejlesztése az orientációs futás alapja.

### Kitartás típusai

1. **Aerob kitartás**: Hosszú, alacsony intenzitás futás
2. **Anaerob kitartás**: Intenzív, rövid futás
3. **Mentális kitartás**: Pszichikai ellenálló képesség

### Kitartás fejlesztés módszerei

1. **Hosszú futások**: Hetente egy hosszú futás
2. **Intervallum edzés**: Magas és alacsony intenzitás váltakozása
3. **Fokozatos terhelés**: Hetente kis növekmény
4. **Helyreállítás**: Megfelelő pihenés szükséges

### Táplálkozás és helyreállítás

- Megfelelő fehérje fogyasztás
- Szénhidráts a energia számára
- Víz fogyasztás hidratáláshoz
- 8 óra alvás szükséges
    `
  },
  { 
    title: 'Felépítés és helyreállítás', 
    slug: 'recovery',
    desc: 'A helyreállítási módszerek az edzés után az optimális fejlődéshez.',
    image: '/images/history-heritage.jpg',
    content: `
## Felépítés és helyreállítás

A helyreállítás ugyanolyan fontos, mint az edzés magával.

### Helyreállítási módszerek

1. **Passzív helyreállítás**: Pihenés és alvás
2. **Aktív helyreállítás**: Könnyű edzés vagy nyújtás
3. **Hideg fürdő**: A gyulladás csökkentésére
4. **Masszázs**: Az izmok lazítására

### Az alvás fontossága

- 7-9 óra alvás szükséges
- Konzisztens alvási ütemezés
- Sötét és hűvös szoba

### Táplálkozás helyreállításért

- Fehérje az izom javítása
- Szénhidráts az energia feltöltéshez
- Folyadék a hidratáláshoz
- Vitamin és ásványok a regenerációhoz

### Túledzés elkerülése

- Figyelj az fáradtságra
- Szánj időt a pihenésre
- Csökkentsd az edzés intenzitása, ha szükséges
    `
  },
];

export default function FundamentalsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <section className="section-spacing">
          <div className="max-w-7xl mx-auto">
            <Link
              href="/"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors mb-8 inline-block"
            >
              ← Vissza
            </Link>
            <h1 className="text-primary mb-6">Az orientációs futás alapjai</h1>
            <p className="text-lg text-muted-foreground mb-12 max-w-2xl">
              Tanulj meg minden szükséges készséget az orientációs futásban. Kezdd az alapokkal és fokozatosan fejleszd a képességeidet.
            </p>

            <div className="grid md:grid-cols-2 gap-8 md:gap-10">
              {fundamentals.map((fundamental) => (
                <Link
                  key={fundamental.slug}
                  href={`/fundamentals/${fundamental.slug}`}
                  className="group overflow-hidden border border-border hover:border-primary transition-all duration-300 hover:shadow-lg"
                >
                  <div className="relative aspect-video overflow-hidden">
                    <Image
                      src={fundamental.image}
                      alt={fundamental.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6 bg-card">
                    <h2 className="text-2xl font-medium text-foreground mb-3 group-hover:text-primary transition-colors">
                      {fundamental.title}
                    </h2>
                    <p className="text-muted-foreground leading-relaxed">
                      {fundamental.desc}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
