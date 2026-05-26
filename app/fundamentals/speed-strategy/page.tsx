import FundamentalTemplate from '@/components/fundamental-template';

const content = `
## Sebesség stratégia

Az orientációs futásban a sebesség és a pontosság egyensúlya kulcsfontosságú.

### Tempó típusai

1. Sprint tempo: Maximális sebesség, kockázat a hibákkal
2. Verseny tempo: Kiegyensúlyozott sebesség és pontosság
3. Kontroll tempo: Lassabb, de nagyon pontos
4. Recovery tempo: Helyreállítás az előző tempó után

### Tempó meghatározása

- Az erő és kitartás szintjétől függ
- A terep nehézségétől függ
- Az útvonal komplexitásától függ

### Stratégia

- Kezdj Conservation tempóban
- Fokozatosan növeld a sebességet
- Figyel az orientációra
- Igazítsd a sebességet az útvonalhoz
`;

export default function SpeedStrategyPage() {
  return <FundamentalTemplate title="Sebesség stratégia" content={content} image="/images/training-preparation.jpg" />;
}
