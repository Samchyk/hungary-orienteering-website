import FundamentalTemplate from '@/components/fundamental-template';

const content = `
## Kitartás fejlesztés

A kitartás fejlesztése az orientációs futás alapja.

### Kitartás típusai

1. Aerob kitartás: Hosszú, alacsony intenzitás futás
2. Anaerob kitartás: Intenzív, rövid futás
3. Mentális kitartás: Pszichikai ellenálló képesség

### Kitartás fejlesztés módszerei

1. Hosszú futások: Hetente egy hosszú futás
2. Intervallum edzés: Magas és alacsony intenzitás váltakozása
3. Fokozatos terhelés: Hetente kis növekmény
4. Helyreállítás: Megfelelő pihenés szükséges

### Táplálkozás és helyreállítás

- Megfelelő fehérje fogyasztás
- Szénhidráts a energia számára
- Víz fogyasztás hidratáláshoz
- 8 óra alvás szükséges
- Vitamin és ásványok fontosak
`;

export default function EnduranceDevelopmentPage() {
  return <FundamentalTemplate title="Kitartás fejlesztés" content={content} image="/images/training-preparation.jpg" />;
}
