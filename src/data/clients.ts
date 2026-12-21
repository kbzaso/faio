// Logos for "Marcas con las que trabajamos" (Studio section). Files live in
// /public/clients.

export type Client = {
  /** Brand name — used as the logo's alt text. */
  name: string;
  logo: string;
  /** Dark logos are inverted (hue kept) so they read on the dark section. */
  invert?: boolean;
};

export const clients: Client[] = [
  { name: "Correos de Chile", logo: "/clients/correoschile.png" },
  { name: "Falabella", logo: "/clients/falabella.png", invert: true },
  { name: "Soprole", logo: "/clients/soprole.png" },
  { name: "5 Luchas Clandestino", logo: "/clients/5lc.avif" },
  { name: "Bóveda Secreta", logo: "/clients/boveda.png" },
  { name: "VGE", logo: "/clients/vge.svg" },
  { name: "Viviana Palominos", logo: "/clients/vivi.svg", invert: true },
  { name: "Cerro Digital", logo: "/clients/cerrodigital.svg" },
  { name: "Conecta Norte", logo: "/clients/conecta-norte.png" },
];
