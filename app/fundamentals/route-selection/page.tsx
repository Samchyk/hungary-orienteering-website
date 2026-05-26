import FundamentalTemplate from '@/components/fundamental-template';

const content = `
## Útvonal kiválasztás

Az optimális útvonal választása a verseny kulcsa. Nem mindig a legrövidebb út a legjobb.

### Útvonal típusai

1. Legrövidebb: Közvetlen vonal a csapatok között
2. Leggyorsabb: Könnyebb terepeket követve
3. Legbiztonságosabb: Könnyű orientációt biztosítva
4. Kombinált: A három faktor figyelembevételével

### Útvonal tervezés

1. Tanulmányozd a térképet
2. Jelöld meg a lehetséges útvonalakat
3. Értékeld az egyes útvonalakat
4. Válassz az optimálisat

### Gyakorlatok

- Térképolvasás gyakorlat
- Útvonal elemzés
- Tempó kalkulus
- Versenyhelyzet szimuláció
`;

export default function RouteSelectionPage() {
  return <FundamentalTemplate title="Útvonal kiválasztás" content={content} image="/images/competition-types.jpg" />;
}
