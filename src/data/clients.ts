// Logos for "Marcas con las que trabajamos" (Studio section). Files live in
// /public/clients. They are shown as white silhouettes (CSS filter), so each file
// needs a transparent background.

export type Client = {
  /** Brand name — used as the logo's alt text. */
  name: string;
  logo: string;
};

export const clients: Client[] = [
  { name: "Correos de Chile", logo: "/clients/correoschile.png" },
  { name: "Falabella", logo: "/clients/falabella.png" },
  { name: "Soprole", logo: "/clients/soprole.png" },
  { name: "Desafío Latam", logo: "/clients/desafio.svg" },
  { name: "Cerro Digital", logo: "/clients/cerrodigital.svg" },
  { name: "Conecta Norte", logo: "/clients/conecta-norte.png" },
  { name: "Viviana Palominos", logo: "/clients/vivi.svg" },
  { name: "5 Luchas Clandestino", logo: "/clients/5lc.avif" },
  { name: "Bóveda Secreta", logo: "/clients/boveda.png" },
  { name: "VGE", logo: "/clients/vge.svg" },
];
