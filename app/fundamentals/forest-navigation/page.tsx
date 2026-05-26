import FundamentalTemplate from '@/components/fundamental-template';

const content = `
## Erdő navigáció

Az erdőben való navigáció speciális készségek és tapasztalat szükséglettel jár.

### Alapelvek

1. Orientálj el magad: Folyamatosan figyelj az irányodra
2. Kövesd a terepvonalakat: Egyenes vonalak követése helyett
3. Figyelj az útvonalakra: Ösvények, potok, erózióvonalak
4. Ellenőrizz a térképen: Rendszeres ellenőrzés szükséges

### Erdő jellemzők

- Sűrű erdő: Nehéz terep, lassú haladás
- Ritka erdő: Könnyebb terep, gyorsabb haladás
- Tisztások: Nyilt terület, könnyű orientáció

### Tippek

- Ne rohanjon vakon
- Figyelj az összes jelekre
- Építs fel egy mentális modelt a terepről
- Tanulj az élményekből
`;

export default function ForestNavigationPage() {
  return <FundamentalTemplate title="Erdő navigáció" content={content} image="/images/forest-navigation.jpg" />;
}
