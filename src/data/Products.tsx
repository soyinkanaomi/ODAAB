export const CATEGORIES = [
  "Cement and blocks",
  "Roofing",
  "Steel and mesh",
  "Boards and fittings",
  "Finishing and paints",
  "Tools",
] as const;

export type Category = (typeof CATEGORIES)[number];

export type Product = {
  id: string; // also the image file name: /public/products/<id>.jpg
  name: string;
  category: Category;
  blurb: string;
  image?: string; // overrides the local file above, e.g. a link the client sent
  /** Sale units. One entry ("Bag", "Each") means there's no choice to show. */
  units: string[];
  /** Pick-from-a-list choice such as size, type, or gauge. */
  options?: { label: string; values: string[] };
};

export type QuoteItem = {
  key: string;
  name: string;
  variant: string;
  unit: string;
  qty: number;
};

export const OTHER = "Other (tell us on WhatsApp)";

export const imageFor = (p: Product) => p.image ?? `/products/${p.id}.jpg`;

export const PRODUCTS: Product[] = [
  {
    id: "cement",
    name: "Cement",
    category: "Cement and blocks",
    blurb: "Different kinds of cement available.",
    units: ["Bag"],
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7qODi1NxVoWTDlbk_uzumqcrcAeA9M2ny_Fr8tq7omQ&s=10",
    options: {
      label: "Cement type",
      values: ["Dangote", "BUA", "Lafarge", OTHER],
    },
  },
  {
    id: "blocks",
    name: "Blocks",
    category: "Cement and blocks",
    blurb: "6 inch and 9 inch blocks.",
    units: ["Each"],
    image:
      "https://media.gettyimages.com/id/984164512/photo/bricks-blocks.jpg?s=612x612&w=0&k=20&c=06C6ht-NyUR5ICC3e3CWE0FFTXjXVjOGSzIFR2u2ADs=",
    options: { label: "Block size", values: ["6 inch", "9 inch"] },
  },
  {
    id: "roofing-sheets",
    name: "Roofing sheets",
    category: "Roofing",
    blurb: "Roofing sheets of any kind.",
    units: ["Bundle", "Retail"],
    image:
      "https://media.gettyimages.com/id/1240788520/photo/corrugated-roofing-sheets-stacked-at-the-sotral-ci-steel-and-aluminum-processing-company-part.jpg?s=612x612&w=0&k=20&c=eK8ggkaCaohoqbQ3dZk6W90zf91WMz1xTl3BJ9x9acA=",

    options: {
      label: "Length / gauge",
      values: ["0.45mm", "0.55mm", "Long span", "Stone-coated", OTHER],
    },
  },
  {
    id: "aluminium-zinc",
    name: "Aluminium zinc",
    category: "Roofing",
    blurb: "Aluminium zinc sheets.",
    image:
      "https://media.gettyimages.com/id/172776597/photo/steel-construction-panels.jpg?s=612x612&w=0&k=20&c=23KcHi3qIM51nOwrk9ynyjZ_Bz_pYOsF7zrjDOQ_TSo=",
    units: ["Bundle", "Retail"],
    options: { label: "Length / gauge", values: ["2m", "3m", "3.6m", OTHER] },
  },
  {
    id: "galvanized-zinc",
    name: "Galvanized zinc",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRY2g977RNAGNVtdHdJHLg6MIxklF0kNb2a5J4k9KikPA&s",
    category: "Roofing",
    blurb: "Galvanized zinc sheets.",
    units: ["Bundle", "Retail"],
    options: { label: "Length / gauge", values: ["2m", "3m", "3.6m", OTHER] },
  },
  {
    id: "steel-rods",
    name: "Steel rods",
    category: "Steel and mesh",
    image:
      "https://media.gettyimages.com/id/1321207705/photo/steel-rods-used-for-construction.jpg?s=612x612&w=0&k=20&c=C27ZhcfY_mvP5nDW91BOb3_hyYUQsClUzsPwgHQ2aew=",
    blurb: "Steel rods in different kinds and sizes.",
    units: ["Bundle", "Retail"],
    options: {
      label: "Rod size",
      values: ["8mm", "10mm", "12mm", "16mm", "20mm", "25mm", OTHER],
    },
  },
  {
    id: "wire-mesh",
    name: "Wire mesh",
    category: "Steel and mesh",
    image:
      "https://media.gettyimages.com/id/144858946/photo/galvanized-wire-mesh.jpg?s=612x612&w=0&k=20&c=FuTLHdNbXIroW3d70ftGrm2pPRDcawlIT6wAMO7QmLU=",
    blurb: "Wire mesh for reinforcing and fencing.",
    units: ["Bundle", "Retail"],
    options: { label: "Size", values: ["4x4", "6x6", OTHER] },
  },
  {
    id: "wire-nets",
    name: "Wire nets",
    category: "Steel and mesh",
    image:
      "https://media.gettyimages.com/id/463849892/photo/abu-dhabi-united-arab-emirates-wire-fishing-baskets-are-stacked-at-dhow-harbour-on-february-5.jpg?s=612x612&w=0&k=20&c=rDpPGsGpUN6mZnriEp5ieXPnSdxP5nw3LdRGT__DgpQ=",
    blurb: "Wire nets.",
    units: ["Bundle", "Retail"],
    options: { label: "Size", values: ["Small", "Medium", "Large", OTHER] },
  },
  {
    id: "boards",
    name: "Boards",
    category: "Boards and fittings",
    image:
      "https://media.gettyimages.com/id/164173321/photo/wood-beams.jpg?s=612x612&w=0&k=20&c=V1MTu3IHQomUKYzsz3ygMOw-_fYm0xh342phqNd8jzo=",
    blurb: "Boards for building and renovation.",
    units: ["Bundle", "Retail"],
    options: {
      label: "Board type",
      values: ["Plywood", "MDF", "Ceiling board", OTHER],
    },
  },
  {
    id: "screws",
    name: "Screws",
    category: "Boards and fittings",
    image:
      "https://media.gettyimages.com/id/2280353695/photo/close-up-of-a-stack-of-new-shiny-screws-against-a-black-background.jpg?s=612x612&w=0&k=20&c=XNGZ8oiGq2K4CYWpZR6k0O_gZ1zIds0zU-20aYLt0qI=",
    blurb: "Screws for boards, roofing and fittings.",
    units: ["Bundle", "Retail"],
    options: { label: "Size", values: ["1 inch", "2 inch", "3 inch", OTHER] },
  },
  {
    id: "staple-pin",
    name: "Staple pin",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRB0SPtElM82vtuePkGNoI6-8l6Stx6MGR2RENqjXWbZg&s=10",
    category: "Boards and fittings",
    blurb: "Staple pins.",
    units: ["Bundle", "Retail"],
    options: { label: "Size", values: ["Small", "Medium", "Large", OTHER] },
  },
  {
    id: "angle-bracket",
    name: "Angle bracket",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMoB0uC6labdZp7olpsIVengkLAohqruqt3rjX9eYB3A&s=10",
    category: "Boards and fittings",
    blurb: "Angle brackets for fixing and support.",
    units: ["Bundle", "Retail"],
    options: { label: "Size", values: ["2 inch", "3 inch", "4 inch", OTHER] },
  },
  {
    id: "paint",
    name: "Paint",
    category: "Finishing and paints",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVtEIzWtG4NRNt46uUgLnTvUpbt1W1ov-H_XNAZOVygw&s=10",
    blurb: "Paint for interior and exterior finishing.",
    units: ["Bucket"],
    options: {
      label: "Paint type",
      values: ["Emulsion", "Gloss", "Primer", "Texture", OTHER],
    },
  },
  {
    id: "hammer",
    name: "Hammer",
    category: "Tools",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjFhOJ-OrMn80bce_vyu3z2tq2zX9YTlsC6ml4RK1IXw&s=10",
    blurb: "Hammers for site work.",
    units: ["Each"],
  },
  {
    id: "shovels",
    name: "Shovels",
    category: "Tools",
    image:
      "https://media.gettyimages.com/id/1377700667/photo/roundmouth-blade.jpg?s=612x612&w=0&k=20&c=hSJjTcqdir3nY9AFKSUERuZlhsFq4xCwMfMDpLGSJJw=",

    blurb: "Shovels for site work.",
    units: ["Each"],
  },
  {
    id: "wheelbarrow",
    name: "Wheelbarrow",
    image:
      " https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzKfSQJdR4Ee_fvXycobQTKOGWrTiMcCiDVpbk1RteLw&s=10",
    category: "Tools",
    blurb: "Wheelbarrows for site work.",
    units: ["Each"],
  },
  {
    id: "trowel",
    name: "Trowel",
    category: "Tools",
    image:
      "https://media.gettyimages.com/id/488492335/photo/brick-layers-trowel-on-concrete-landscape.jpg?s=612x612&w=0&k=20&c=ucqbPmP2fXZ4RDg4BI90yvcubOJEvnaFkHSBTn5jsag=",
    blurb: "Trowels for plastering and finishing.",
    units: ["Each"],
  },
  {
    id: "head-pan",
    name: "Head pan",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxJ9XSZ6rW_SqTwC8KbA5Dzsc6eXWglb4ewNrmZtGJYA&s=10",
    category: "Tools",
    blurb: "Head pans for site work.",
    units: ["Each"],
  },
];