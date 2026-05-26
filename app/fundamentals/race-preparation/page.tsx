import FundamentalTemplate from '@/components/fundamental-template';

const content = `
## Versenyfelkészülés

A megfelelő felkészülés a verseny sikerének alapja.

### Felkészülés fázisai

1. Hosszú felkészülés: 8-12 hét előtte
2. Közép felkészülés: 4-8 hét előtte
3. Közeli felkészülés: 1-2 hét előtte
4. Végső felkészülés: Az utolsó napok

### Felkészülés elemei

- Fizikai edzés: Futás, erő, kitartás
- Technikai edzés: Térképolvasás, navigáció
- Mentális felkészülés: Vizualizáció, önbizalom
- Felszerelés: Tesztelés és ellenőrzés

### Verseny előtti nap

- Nyugodt edzés vagy pihenés
- Alapos felszerelés ellenőrzése
- Korai alvás
- Reggelit rendesen fogyasztás
- Terep felderítés ha lehetséges
`;

export default function RacePreparationPage() {
  return <FundamentalTemplate title="Versenyfelkészülés" content={content} image="/images/race-finish.jpg" />;
}
