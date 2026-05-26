import FundamentalTemplate from '@/components/fundamental-template';

const content = `
## Edzésgyakorlatok

Az orientációs futásban való fejlődéshez szükséges rendszeres és tervezett edzés.

### Edzési típusok

1. Technika edzés: Térképolvasás és navigáció
2. Sebességedzés: Sprint és intervallum edzés
3. Állóképesség: Hosszú távolságok futása
4. Erőedzés: Fizikai erő fejlesztése

### Konkrét gyakorlatok

- Térképolvasás gyakorlat: Különböző térképeken gyakorolni
- Terep futás: Erdőben való futás
- Technika verseny: Kontrolálható verseny
- Intervallum edzés: Magas és alacsony intenzitás váltakozása

### Edzés ütemezése

- 3 nap hetente kezdetnek
- Fokozatosan növeld a gyakorlat számát
- Szánj időt a pihenésre
- Változtasd az edzés típusát
`;

export default function TrainingExercisesPage() {
  return <FundamentalTemplate title="Edzésgyakorlatok" content={content} image="/images/training-preparation.jpg" />;
}
