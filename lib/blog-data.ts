export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  topic: string;
  featured?: boolean;
}

export const blogArticles: BlogArticle[] = [
  {
    id: '1',
    slug: 'hogyan-kezdj-el-tajfutassal',
    title: 'Hogyan kezdj el tájfutással?',
    excerpt: 'Egy kezdő útmutató az orientációs futás világába lépéshez.',
    topic: 'Kezdők',
    featured: true,
    content: `
A tájfutás egy olyan sport, amely kombinál a futást, a térképolvasást és az erdő közötti navigációt. 
Tökéletes módja annak, hogy kitöltsd az érdekes és kalandos utat, miközben fizikailag aktív maradsz.

## Mit kell tudnod a kezdéshez?

1. **Alapvető felszerelés**: Futócipő, kényelmes ruha és egy iránytű
2. **Térképolvasás**: Megtanulni az orientációs futás szimbólumai
3. **Helyi csapatok**: Csatlakozz egy orientációs futó csapathoz

## Kezdő szint edzés

Kezdd az alacsony terepen, ahol a térkép egyszerűbb. Fokozatosan növeld a nehézséget,
ahogy fejlődsz. A legfontosabb az alapok megtanulása és a szórakozás.
    `,
  },
  {
    id: '2',
    slug: 'termo-mapak-olvasasa',
    title: 'Térképek olvasása - Az alapok',
    excerpt: 'Megtanulni az orientációs futás térképek szimbólumait és vonalait.',
    topic: 'Alapok',
    featured: true,
    content: `
Az orientációs futás térképei speciális szimbólumokkal készülnek, amelyek a terepet reprezentálják.
A térképolvasás megtanulása az első és legfontosabb lépés.

## Alapvető szimbólumok

- Sötét vonal: Út
- Zöld: Erdő
- Kék: Víz
- Barna: Emelkedés
- Szürke: Szikla

## Praktika

Kezdj az egyszerű térképpel, és fokozatosan haladj a bonyolultabb versetek felé.
    `,
  },
  {
    id: '3',
    slug: 'iranytu-hasznalata',
    title: 'Az iránytű helyes használata',
    excerpt: 'Nézd meg, hogyan lehet hatékonyan használni az iránytűt a navigációban.',
    topic: 'Alapok',
    featured: true,
    content: `
Az iránytű az egyik legfontosabb navigációs eszköz a tájfutásban. Helyes használata
létfontosságú az orientációs futás sikeréhez.

## Lépések az iránytű használatához

1. Helyezd az iránytűt a térképre
2. Jelöld ki a célpontod
3. Igazítsd az iránytűt az északi irányra
4. Tartsd az iránytűt vízszintesen
    `,
  },
  {
    id: '4',
    slug: 'edzesgyakorlatok',
    title: 'Hatékony edzésgyakorlatok',
    excerpt: 'Ismerj meg hasznos edzésgyakorlatokat a fejlődéshez.',
    topic: 'Edzés',
    featured: false,
    content: `
Az orientációs futásban való fejlődés szükséges rendszeres edzés. Íme néhány hatékony gyakorlat.

## Gyakorlatok

- Sprint edzés: Rövid, intenzív futások
- Hosszútáv: Fokozatos futások
- Technikai gyakorlatok: Térképolvasás és navigáció
    `,
  },
  {
    id: '5',
    slug: 'versenyfelkeszuleshez',
    title: 'Versenyfelkészülés - Tippek és trükkök',
    excerpt: 'Készülj fel a versenyre ezekkel a praktikus tippekkel.',
    topic: 'Verseny',
    featured: false,
    content: `
Az előzte versenyfelkészülés kulcsa a sikeres versenyezésnek. Íme néhány tanács.

## Felkészülés

1. Elég alváson: 8 óra alvás szükséges
2. Megfelelő táplálkozás: Energiatartalmú étrendben
3. Technikai készségek: Előzetes térképolvasás
4. Pszichikus felkészülés: Pozitív gondolkodás
    `,
  },
  {
    id: '6',
    slug: 'erdones-navigacio',
    title: 'Erdő navigáció - Nem elveszni az erdőben',
    excerpt: 'Tanuld meg a technikákat az erdőben való biztonságos és hatékony navigációhoz.',
    topic: 'Alapok',
    featured: false,
    content: `
Az erdő navigáció egy speciális készség a tájfutásban. Ez magában foglalja a terephez való alkalmazkodást.

## Erdő navigáció alapjai

- Orientálj el magad folyamatosan
- Kövesd a terepvonalakat
- Figyelj az útvonalakra
    `,
  },
  {
    id: '7',
    slug: 'fizikai-es-szellemi-kitartas',
    title: 'Fizikai és szellemi kitartás fejlesztése',
    excerpt: 'Erősítsd meg a tested és elméd a tájfutáshoz szükséges kitartáshoz.',
    topic: 'Edzés',
    featured: false,
    content: `
A kitartás fejlesztése hosszú folyamat, de elengedhetetlen az orientációs futásban.

## Kitartás fejlesztés

- Fokozatos terhelés növelés
- Rendszeres edzés
- Helyes táplálkozás
- Megfelelő regeneráció
    `,
  },
  {
    id: '8',
    slug: 'helyeselt-teknik-futashoz',
    title: 'Helyes futási technika orientációs futásban',
    excerpt: 'Ismerj meg az ideális futási technikát az erdőben való futáshoz.',
    topic: 'Futás',
    featured: false,
    content: `
A futási technika az orientációs futás egyik alapja. A helyes technika meghátározza az eredményt.

## Futási technika

- Fej fel: Figyeld a terepet
- Kar mozgás: Egyensúlyban
- Lábmozgás: Ritmikus és kontrollált
    `,
  },
  {
    id: '9',
    slug: 'verseny-strategi',
    title: 'Verseny stratégia - Hogyan nyerhetsz?',
    excerpt: 'Tanulj meg verseny stratégiákat és taktikákat a legjobb eredményre.',
    topic: 'Verseny',
    featured: false,
    content: `
A verseny stratégia nagyon fontos az orientációs futásban. Nem csak a sebesség számít, hanem az okosság is.

## Stratégia

- Útvonal tervezés: Válassz az optimális útvonalat
- Tempó kezelés: Nem túl gyors, nem túl lassú
- Mentális fókusz: Maradj összpontosított
    `,
  },
  {
    id: '10',
    slug: 'terepismeret-fejlesztese',
    title: 'Terepismeret fejlesztése',
    excerpt: 'Hogyan lehet jobban megtanulni az ismeretlen terepeket?',
    topic: 'Alapok',
    featured: false,
    content: `
A terepismeret egy kulcsfontosságú képesség a tájfutásban. Minél jobban ismersz egy terepet,
annál jobb eredményre számíthatsz.

## Terepismeret

- Helyi edzések: Rendszeresen edzz az ismerős terepen
- Térképolvasás: Előzd meg a térképet
- Kaland: Felfedezz új helyeket
    `,
  },
  {
    id: '11',
    slug: 'es-kozbeni-orientacio-feluditések',
    title: 'Orientáció középen futás közben - Felülvizsgálat',
    excerpt: 'Megtanulni az orientáció fenntartásáról az utolsó percekben.',
    topic: 'Alapok',
    featured: false,
    content: `
Az orientáció megtartása a verseny közben kritikus. Még az utolsó percekben sem szabad elveszíteni az irányot.

## Orientáció fenntartása

- Gyakori térképellenőrzés
- Út követés
- Útjelzések figyelése
    `,
  },
  {
    id: '12',
    slug: 'gyogyulas-es-preventio',
    title: 'Sérülések megelőzése és gyógyulása',
    excerpt: 'Szerezz be információt az orientációs futás során előforduló sérülésekről.',
    topic: 'Egészség',
    featured: false,
    content: `
A sérülések megelőzése nagyon fontos. Az orientációs futás során sok sérülés előfordulhat.

## Sérülések megelőzése

- Megfelelő felszerelés
- Megfelelő felwarmup
- Fokozatos terhelés
- Helyes technika
    `,
  },
  {
    id: '13',
    slug: 'pulzuszona-edzes',
    title: 'Pulzuszona alapú edzés tájfutáshoz',
    excerpt: 'Tudd meg, hogyan használhatod a pulzuszónaokat az edzés optimalizálásához.',
    topic: 'Edzés',
    featured: false,
    content: `
A pulzuszona alapú edzés egy tudományos megközelítés az edzéshez. Ez lehetővé teszi az edzés optimalizálását.

## Pulzuszónák

- Zóna 1: Könnyű edzés
- Zóna 2: Aerob edzés
- Zóna 3: Anaerob edzés
- Zóna 4: VO2 Max edzés
- Zóna 5: Anaerob küszöb
    `,
  },
  {
    id: '14',
    slug: 'taplalkozas-sportversen',
    title: 'Táplálkozás az orientációs futáshoz',
    excerpt: 'Ismerj meg a helyes táplálkozást az orientációs futás teljesítménye érdekében.',
    topic: 'Egészség',
    featured: false,
    content: `
A helyes táplálkozás kulcsa az orientációs futás sikerének. Az energia szintek nyomon követése nagyon fontos.

## Táplálkozás tippek

- Szénhidrátok: Energia forrása
- Fehérjék: Izom fejlesztése
- Zsírok: Hosszú energiaforrás
- Vízfogyasztás: Hidratálás kritikus
    `,
  },
  {
    id: '15',
    slug: 'mental-kepesites',
    title: 'Mentális felkészítés az orientációs futáshoz',
    excerpt: 'Erősítsd meg a mentális erődet és fókuszodat az orientációs futás versenyeihez.',
    topic: 'Pszichológia',
    featured: false,
    content: `
A mentális felkészítés ugyanolyan fontos, mint a fizikai edzés. Az elme ereje meghatározza a versenyt.

## Mentális stratégiák

- Pozitív gondolkodás
- Vizualizáció
- Célfixálás
- Stresszkezelés
- Önbizalom építés
    `,
  },
];
