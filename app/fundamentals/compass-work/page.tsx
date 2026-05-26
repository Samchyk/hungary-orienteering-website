import FundamentalTemplate from '@/components/fundamental-template';

const content = `
## Iránytű használat

Az iránytű az egyik legfontosabb eszköz az orientációs futásban. Helyes használata létfontosságú.

### Az iránytű részei

1. Tábla: A térkép alatt marad
2. Lencse: A forgó részben van
3. Nyíl: Mutatja az északi irányát
4. Gyűrű: A fokokat mutatja

### Alapvető lépések

1. Helyezd az iránytűt a térképre
2. Jelöld meg a célt és a jelenlegi helyzeted
3. Forgasd az iránytűt úgy, hogy a nyil az észak felé mutasson
4. Forgasd a térképet az iránytűvel való összhangba

### Gyakorlatok

- Térképtájolás
- Irányvektor meghatározása
- Távolság mérése
- Tereptárgya meghatározása
`;

export default function CompassWorkPage() {
  return <FundamentalTemplate title="Iránytű használat" content={content} image="/images/compass-work.jpg" />;
}
