import FundamentalTemplate from '@/components/fundamental-template';

const content = `
## Térképolvasás alapjai

A sport orienteering térképei speciális szimbólumokkal készülnek, amelyek a terepet reprezentálják és segítik a navegációt.

### Alapvető szimbólumok

- Fekete vonalak: Utak és ösvények
- Zöld: Erdő és vegetáció
- Kék: Víz (folyók, tavak, csatornák)
- Barna: Domborzat és szintvonalak
- Szürke: Szikla és sziklafelszín

### Térképolvasás gyakorlatok

1. Kezdj az egyszerű térképekkel
2. Gyakorolj az alapvető szimbólumok azonosítása
3. Fokozatosan haladj az összetettebb térképekhez
4. Gyakorolj a térképet forgassál

### Tippek

- A térkép tájolása a nagyobb pontosságért
- Figyelj az összes részletre
- Ne hagyj ki semmit a térképről
- Rendszeres gyakorlás szükséges
- Csapattársaid tanácsait hallgasd meg
`;

export default function MapReadingPage() {
  return <FundamentalTemplate title="Térképolvasás" content={content} image="/images/map-reading.jpg" />;
}
