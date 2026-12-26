import { slugify } from "@/lib/slug";
import type {
  CategoriaResumen,
  ImagenPublica,
  ValorPublico,
  OpcionPublica,
  ProductoPublico,
  ProductoResumen,
  VariantePublica,
} from "@/types/catalogo";

/*
 * Datos de ejemplo con la forma de GET /catalogo/producto y
 * GET /catalogo/producto/:slug (PUBLIC_USE_MOCKS). Las imágenes son
 * placeholders planos generados aquí (SVG 4:5), no fotos: marcan el lugar de la
 * foto sin simular una prenda.
 */

function placeholder(fondo: string, etiqueta = "IMAGEN DE EJEMPLO"): string {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(fondo.slice(i, i + 2), 16));
  const oscuro = 0.299 * r! + 0.587 * g! + 0.114 * b! < 128;
  const texto = oscuro ? "#A8A49E" : "#85817B";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000"><rect width="800" height="1000" fill="${fondo}"/><text x="400" y="510" fill="${texto}" font-family="Georgia,serif" font-size="28" text-anchor="middle" letter-spacing="6">${etiqueta}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

// --- Opciones compartidas (opcion / opcion_valor) -----------------------------

const COLORES = {
  negro: { id: 101, valor: "Negro", colorHex: "#080808" },
  marfil: { id: 102, valor: "Marfil", colorHex: "#F3EFE6" },
  arena: { id: 103, valor: "Arena", colorHex: "#D8CBB5" },
  oliva: { id: 104, valor: "Oliva", colorHex: "#6B6B4E" },
  marino: { id: 105, valor: "Azul marino", colorHex: "#1F2A44" },
  celeste: { id: 106, valor: "Celeste", colorHex: "#BCD0E0" },
} as const;
type Color = keyof typeof COLORES;

const ALFA = ["S", "M", "L", "XL"].map((valor, i) => ({
  id: 201 + i,
  valor,
  colorHex: null,
}));
const EU = ["36", "38", "40", "42"].map((valor, i) => ({
  id: 211 + i,
  valor,
  colorHex: null,
}));

type Tallas = "ALFA" | "EU" | null;

// --- Catálogo de ejemplo -------------------------------------------------------

const cat = (nombre: string, slug: string): CategoriaResumen => ({
  nombre,
  slug,
});
const vestidos = cat("Vestidos", "vestidos");
const blusas = cat("Blusas", "blusas");
const jeansMujer = cat("Jeans", "jeans-mujer");
const sastreMujer = cat("Sastre", "sastre-mujer");
const mangaCorta = cat("Manga corta", "poleras-manga-corta");
const mangaLarga = cat("Manga larga", "poleras-manga-larga");
const camisas = cat("Camisas", "camisas");
const pantalonesHombre = cat("Pantalones", "pantalones-hombre");
const accesorios = cat("Accesorios", "accesorios");

interface Semilla {
  nombre: string;
  categoria: CategoriaResumen;
  precio: number;
  /** Recargo de la talla más grande (precio por variante). */
  recargo?: number;
  colores: Color[];
  tallas: Tallas;
  material: string;
  agotado?: boolean;
}

const semillas: Semilla[] = [
  {
    nombre: "Vestido Midi Lino",
    categoria: vestidos,
    precio: 389,
    colores: ["arena", "negro"],
    tallas: "ALFA",
    material: "100 % lino",
  },
  {
    nombre: "Vestido Camisero",
    categoria: vestidos,
    precio: 349,
    recargo: 20,
    colores: ["celeste", "marfil"],
    tallas: "ALFA",
    material: "Popelina de algodón",
  },
  {
    nombre: "Vestido Slip Satén",
    categoria: vestidos,
    precio: 420,
    colores: ["negro"],
    tallas: "ALFA",
    material: "Satén de viscosa",
    agotado: true,
  },
  {
    nombre: "Blusa Seda Cuello Bebé",
    categoria: blusas,
    precio: 259,
    colores: ["marfil", "negro"],
    tallas: "ALFA",
    material: "Seda artificial",
  },
  {
    nombre: "Blusa Popelina Oversize",
    categoria: blusas,
    precio: 219,
    recargo: 20,
    colores: ["marfil", "celeste", "negro"],
    tallas: "ALFA",
    material: "Popelina de algodón",
  },
  {
    nombre: "Jean Recto Tiro Alto",
    categoria: jeansMujer,
    precio: 350,
    colores: ["marino", "negro"],
    tallas: "EU",
    material: "Denim rígido 100 % algodón",
  },
  {
    nombre: "Jean Wide Leg",
    categoria: jeansMujer,
    precio: 365,
    colores: ["celeste"],
    tallas: "EU",
    material: "Denim 98 % algodón, 2 % elastano",
  },
  {
    nombre: "Pantalón Sastre Pinzas",
    categoria: sastreMujer,
    precio: 329,
    colores: ["negro", "arena"],
    tallas: "EU",
    material: "Crepé de poliéster y viscosa",
  },
  {
    nombre: "Polera Básica Algodón Pima",
    categoria: mangaCorta,
    precio: 149,
    colores: ["marfil", "negro", "oliva"],
    tallas: "ALFA",
    material: "Algodón pima peinado",
  },
  {
    nombre: "Polera Boxy Heavyweight",
    categoria: mangaCorta,
    precio: 179,
    recargo: 10,
    colores: ["negro", "arena"],
    tallas: "ALFA",
    material: "Algodón 240 g/m²",
  },
  {
    nombre: "Polera Henley",
    categoria: mangaLarga,
    precio: 199,
    colores: ["oliva"],
    tallas: "ALFA",
    material: "Algodón flameado",
    agotado: true,
  },
  {
    nombre: "Camisa Oxford",
    categoria: camisas,
    precio: 289,
    colores: ["celeste", "marfil"],
    tallas: "ALFA",
    material: "Oxford de algodón",
  },
  {
    nombre: "Camisa Lino Cuello Cubano",
    categoria: camisas,
    precio: 299,
    recargo: 20,
    colores: ["arena", "negro"],
    tallas: "ALFA",
    material: "100 % lino",
  },
  {
    nombre: "Pantalón Chino",
    categoria: pantalonesHombre,
    precio: 310,
    colores: ["arena", "marino", "oliva"],
    tallas: "EU",
    material: "Gabardina de algodón",
  },
  {
    nombre: "Bolso Tote Cuero",
    categoria: accesorios,
    precio: 450,
    colores: ["negro", "arena"],
    tallas: null,
    material: "Cuero vacuno curtido vegetal",
  },
  {
    nombre: "Cinturón Cuero Liso",
    categoria: accesorios,
    precio: 159,
    colores: ["negro"],
    tallas: null,
    material: "Cuero vacuno",
  },
];

const GUIA_ALFA = `Medidas del cuerpo, en centímetros.
S: pecho 86–90 · cintura 70–74
M: pecho 91–96 · cintura 75–80
L: pecho 97–102 · cintura 81–86
XL: pecho 103–108 · cintura 87–92`;

const GUIA_EU = `Medidas del cuerpo, en centímetros.
36: cintura 66 · cadera 92
38: cintura 70 · cadera 96
40: cintura 74 · cadera 100
42: cintura 78 · cadera 104`;

function fichaDesde(semilla: Semilla, id: number): ProductoPublico {
  const colores = semilla.colores.map((c) => COLORES[c]);
  const tallas =
    semilla.tallas === "ALFA" ? ALFA : semilla.tallas === "EU" ? EU : null;

  const opciones: OpcionPublica[] = [
    {
      id: 1,
      codigo: "COLOR",
      nombre: "Color",
      grupo: "GENERAL",
      valores: colores,
    },
    ...(tallas
      ? [
          {
            id: 2,
            codigo: "TALLA",
            nombre: "Talla",
            grupo: semilla.tallas!,
            valores: tallas,
          },
        ]
      : []),
  ];

  // Producto cartesiano de valores; algunas combinaciones agotadas (determinista).
  type Valor = ValorPublico;
  const combinaciones: Valor[][] = colores.flatMap((color): Valor[][] =>
    tallas ? tallas.map((talla) => [color, talla]) : [[color]],
  );
  const variantes: VariantePublica[] = combinaciones.map((combo, i) => {
    const ultimaTalla = tallas && combo[1] === tallas.at(-1);
    return {
      id: id * 100 + i,
      sku: [
        slugify(semilla.nombre).slice(0, 6),
        ...combo.map((v) => slugify(v.valor).slice(0, 3)),
      ]
        .join("-")
        .toUpperCase(),
      disponible: !semilla.agotado && (id + i) % 5 !== 2,
      precio: semilla.precio + (ultimaTalla ? (semilla.recargo ?? 0) : 0),
      valoresIds: combo.map((v) => v.id),
    };
  });

  const imagenes: ImagenPublica[] = colores.flatMap((color) =>
    [1, 2, 3].map((n) => ({
      url: placeholder(color.colorHex, `${color.valor.toUpperCase()} · ${n}`),
      textoAlternativo: `${semilla.nombre} en color ${color.valor.toLowerCase()}, vista ${n}`,
      opcionValorId: color.id,
    })),
  );

  const precios = variantes.map((v) => v.precio);
  return {
    id,
    nombre: semilla.nombre,
    slug: slugify(semilla.nombre),
    marca: "NEEMA",
    categoria: semilla.categoria,
    precioDesde: Math.min(...precios),
    precioHasta: Math.max(...precios),
    disponible: variantes.some((v) => v.disponible),
    descripcion: `${semilla.nombre} de corte limpio y caída natural, pensada para usarse todos los días y durar muchas temporadas.\n\nConfeccionada en ${semilla.material.toLowerCase()}, con terminaciones cuidadas y costuras reforzadas.`,
    especificaciones: {
      Material: semilla.material,
      Cuidado: "Lavar a mano o en ciclo delicado, en frío. No usar secadora.",
      Origen: "Hecho en Bolivia",
    },
    guiaTallas:
      semilla.tallas === "ALFA"
        ? GUIA_ALFA
        : semilla.tallas === "EU"
          ? GUIA_EU
          : null,
    opciones,
    variantes,
    imagenes,
  };
}

/** Fichas completas, más nuevas primero (orden por defecto de la API). */
export const mockFichas: ProductoPublico[] = semillas
  .map((semilla, i) => fichaDesde(semilla, i + 1))
  .reverse();

/** Tarjetas derivadas de las fichas, como las arma el backend. */
export const mockProductos: ProductoResumen[] = mockFichas.map(
  ({
    id,
    nombre,
    slug,
    marca,
    categoria,
    precioDesde,
    precioHasta,
    disponible,
    imagenes,
    opciones,
  }) => ({
    id,
    nombre,
    slug,
    marca,
    categoria,
    precioDesde,
    precioHasta,
    disponible,
    imagenUrl: imagenes[0]?.url ?? null,
    colores: opciones
      .filter((o) => o.codigo === "COLOR")
      .flatMap((o) => o.valores),
    tallas: opciones
      .filter((o) => o.codigo === "TALLA")
      .flatMap(({ grupo, valores }) =>
        valores.map(({ id: valorId, valor }, orden) => ({
          id: valorId,
          valor,
          grupo,
          orden,
        })),
      ),
  }),
);
