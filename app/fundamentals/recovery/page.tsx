import FundamentalTemplate from '@/components/fundamental-template';

const content = `
## Felépítés és helyreállítás

A helyreállítás ugyanolyan fontos, mint az edzés magával.

### Helyreállítási módszerek

1. Passzív helyreállítás: Pihenés és alvás
2. Aktív helyreállítás: Könnyű edzés vagy nyújtás
3. Hideg fürdő: A gyulladás csökkentésére
4. Masszázs: Az izmok lazítására

### Az alvás fontossága

- 7-9 óra alvás szükséges
- Konzisztens alvási ütemezés
- Sötét és hűvös szoba
- Rendszeres alvási szokások

### Táplálkozás helyreállításért

- Fehérje az izom javítása
- Szénhidráts az energia feltöltéshez
- Folyadék a hidratáláshoz
- Vitamin és ásványok a regenerációhoz

### Túledzés elkerülése

- Figyelj az fáradtságra
- Szánj időt a pihenésre
- Csökkentsd az edzés intenzitása, ha szükséges
- Hallgasd meg a testedet
`;

export default function RecoveryPage() {
  return <FundamentalTemplate title="Felépítés és helyreállítás" content={content} image="/images/history-heritage.jpg" />;
}
