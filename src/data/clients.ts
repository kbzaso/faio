// Logos for "Marcas con las que trabajamos" (landing strip after the hero). Files live in
// /public/clients. They are shown as white silhouettes (CSS filter), so each file
// needs a transparent background, trimmed tight (no empty margin around the mark).
//
// `size` balances them optically: equal visual area instead of equal height, so
// wide wordmarks get shorter and compact marks taller, with a small nudge for ink
// density (thin strokes up, heavy marks down). Roughly
// sqrt(3 / aspectRatio) * (0.35 / inkDensity) ** 0.3, where 1 = a 3:1 logo.

export type Client = {
  /** Brand name — used as the logo's alt text. */
  name: string;
  logo: string;
  /** Height multiplier for optical balance (see note above). */
  size: number;
};

export const clients: Client[] = [
  { name: "Correos de Chile", logo: "/clients/correoschile.png", size: 0.61 },
  { name: "Falabella", logo: "/clients/falabella.png", size: 0.72 },
  { name: "Soprole", logo: "/clients/soprole.png", size: 1.47 },
  { name: "Desafío Latam", logo: "/clients/desafio.svg", size: 1.13 },
  { name: "Cerro Digital", logo: "/clients/cerrodigital.svg", size: 1.04 },
  { name: "Conecta Norte", logo: "/clients/conecta-norte.png", size: 0.96 },
  { name: "Viviana Palominos", logo: "/clients/vivi.svg", size: 1.25 },
  { name: "5 Luchas Clandestino", logo: "/clients/5lc.avif", size: 1.23 },
  { name: "Bóveda Secreta", logo: "/clients/boveda.png", size: 0.91 },
  { name: "VGE", logo: "/clients/vge.svg", size: 0.93 },
];
