export type Category =
  | 'Todos'
  | 'Salas'
  | 'Comedor y Cocina'
  | 'Dormitorios'
  | 'Estudio y Entrada';

export interface Swatch {
  id: string;
  name: string;
  hex: string;
  filterCss?: string;
  tintOverlay?: string;
  tintOpacity?: number;
  blendMode?: 'color' | 'multiply' | 'soft-light';
}

export interface StoreConfig {
  storeName: string;
  city: string;
  whatsappNumber: string;
}

export interface Product {
  id: string;
  name: string;
  category: Exclude<Category, 'Todos'> | 'Objetos';
  dimensions: string;
  leadTime: string;
  price: number;
  compareAtPrice?: number;
  material: string;
  image: string;
  interiorImage?: string;
  alt: string;
  variants: string[];
  swatches: Swatch[];
  isCustom?: boolean;
}

export const DEFAULT_STORE_CONFIG: StoreConfig = {
  storeName: 'nido',
  city: 'Huancayo',
  whatsappNumber: '51964820110',
};

export const HERO_IMAGE = {
  src: '/src/assets/images/peru_hero_sala_lima_1795801822424.jpg',
  alt: 'Sala y comedor moderno con seccional en L, mesa de madera y luz natural',
};

export interface HeroSlide {
  id: string;
  src: string;
  alt: string;
  caption: string;
  subcaption: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-sala-lima',
    src: '/src/assets/images/peru_hero_sala_lima_1795801822424.jpg',
    alt: 'Sala y comedor moderno con seccional en L, mesa de madera y luz natural',
    caption: 'Sala y comedor integral',
    subcaption: 'Líneas limpias en madera natural y lino',
  },
  {
    id: 'slide-seccional',
    src: '/src/assets/images/peru_seccional_l_1795801822128.jpg',
    alt: 'Seccional en L tapizado en lino beige antimanchas con patas de madera natural',
    caption: 'Seccional en L Villa · 250 cm',
    subcaption: 'Tapiz antimanchas · S/ 2,390',
  },
  {
    id: 'slide-comedor',
    src: '/src/assets/images/peru_comedor_6_sillas_1795801823110.jpg',
    alt: 'Juego de comedor rectangular para 6 personas en madera tornillo natural',
    caption: 'Comedor 6 Sillas Tornillo',
    subcaption: 'Madera maciza · Entrega inmediata',
  },
  {
    id: 'slide-dormitorio',
    src: '/src/assets/images/peru_dormitorio_2plazas_1795801824004.jpg',
    alt: 'Dormitorio moderno con cabecera vertical tapizada y veladores de madera',
    caption: 'Dormitorio Capitoné · 2 Plazas',
    subcaption: '1.5 plazas, 2 plazas y Queen',
  },
  {
    id: 'slide-calma',
    src: '/src/assets/images/hero_nido_living_1795796278840.jpg',
    alt: 'Sala minimalista con sofá de lino, mesa de roble y cortinas vaporosas',
    caption: 'Espacios que respiran',
    subcaption: 'Colores y medidas a pedido',
  },
];

export const LOOKBOOK_IMAGE = {
  src: '/src/assets/images/lookbook_espacio_calma_1795796281465.jpg',
  alt: 'Comedor y rincón de lectura minimalista con muebles de madera y cortinas de lino',
};

export interface CategoryCard {
  id: Category;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
}

export const CATEGORY_CARDS: CategoryCard[] = [
  {
    id: 'Todos',
    title: 'Toda la colección',
    subtitle: 'Todas las piezas',
    image: '/src/assets/images/peru_hero_sala_lima_1795801822424.jpg',
    alt: 'Vista general de sala y comedor moderno en madera y lino',
  },
  {
    id: 'Salas',
    title: 'Salas',
    subtitle: 'Seccionales, racks y mesas',
    image: '/src/assets/images/peru_seccional_l_1795801822128.jpg',
    alt: 'Seccional en L tapizado en lino beige antimanchas',
  },
  {
    id: 'Comedor y Cocina',
    title: 'Comedor y Cocina',
    subtitle: 'Mesas, sillas y alacenas',
    image: '/src/assets/images/peru_comedor_6_sillas_1795801823110.jpg',
    alt: 'Juego de comedor de 6 sillas en madera tornillo natural',
  },
  {
    id: 'Dormitorios',
    title: 'Dormitorios',
    subtitle: 'Camas, roperos y cómodas',
    image: '/src/assets/images/peru_dormitorio_2plazas_1795801824004.jpg',
    alt: 'Dormitorio moderno con cabecera capitoné y veladores',
  },
  {
    id: 'Estudio y Entrada',
    title: 'Estudio y Entrada',
    subtitle: 'Escritorios y recibidores',
    image: '/src/assets/images/peru_escritorio_estudio_1795804726663.jpg',
    alt: 'Escritorio home office en madera con cajones',
  },
];

const SWATCH_PRESETS = {
  base: (id: string, name: string, hex: string): Swatch => ({
    id,
    name,
    hex,
    filterCss: 'none',
  }),
  carbon: (id: string, name: string, hex = '#383835'): Swatch => ({
    id,
    name,
    hex,
    filterCss: 'brightness(0.68) contrast(1.18) saturate(0.28)',
    tintOverlay: '#262624',
    tintOpacity: 0.45,
    blendMode: 'multiply',
  }),
  olivo: (id: string, name: string, hex = '#6D7D67'): Swatch => ({
    id,
    name,
    hex,
    filterCss: 'brightness(0.92) contrast(1.06) saturate(1.05)',
    tintOverlay: '#536B4D',
    tintOpacity: 0.48,
    blendMode: 'color',
  }),
  azulAcero: (id: string, name: string, hex = '#4F6575'): Swatch => ({
    id,
    name,
    hex,
    filterCss: 'brightness(0.88) contrast(1.08) saturate(1.05)',
    tintOverlay: '#3E5A6E',
    tintOpacity: 0.5,
    blendMode: 'color',
  }),
  camel: (id: string, name: string, hex = '#C49A6C'): Swatch => ({
    id,
    name,
    hex,
    filterCss: 'sepia(0.26) saturate(1.32) brightness(0.96)',
    tintOverlay: '#B9834E',
    tintOpacity: 0.38,
    blendMode: 'color',
  }),
  nogal: (id: string, name: string, hex = '#6E4F38'): Swatch => ({
    id,
    name,
    hex,
    filterCss: 'sepia(0.44) brightness(0.74) contrast(1.16) saturate(1.24)',
    tintOverlay: '#593B24',
    tintOpacity: 0.38,
    blendMode: 'multiply',
  }),
  miel: (id: string, name: string, hex = '#B88450'): Swatch => ({
    id,
    name,
    hex,
    filterCss: 'sepia(0.32) saturate(1.42) brightness(0.94) contrast(1.06)',
    tintOverlay: '#B27A40',
    tintOpacity: 0.32,
    blendMode: 'color',
  }),
  blanco: (id: string, name: string, hex = '#EAE7E1'): Swatch => ({
    id,
    name,
    hex,
    filterCss: 'brightness(1.1) saturate(0.38) contrast(1.02)',
    tintOverlay: '#F4F2EE',
    tintOpacity: 0.28,
    blendMode: 'soft-light',
  }),
};

export const CATALOG_PRODUCTS: Product[] = [
  {
    id: 'seccional-villa',
    name: 'Seccional en L Villa · 250 cm',
    category: 'Salas',
    dimensions: '250 × 165 cm',
    leadTime: 'Fabricación 5 días',
    price: 2390,
    compareAtPrice: 2690,
    material: 'Estructura en madera tornillo y tapiz lavable antimanchas.',
    image: '/src/assets/images/peru_seccional_l_1795801822128.jpg',
    alt: 'Seccional en L tapizado en lino beige antimanchas con patas de madera natural',
    variants: ['Lino Antimanchas', 'Terciopelo', 'Microfibra'],
    swatches: [
      SWATCH_PRESETS.base('avena', 'Avena', '#D6CFC4'),
      SWATCH_PRESETS.olivo('olivo', 'Olivo', '#6D7D67'),
      SWATCH_PRESETS.azulAcero('acero', 'Azul Acero', '#4F6575'),
      SWATCH_PRESETS.carbon('carbon', 'Carbón', '#383835'),
    ],
  },
  {
    id: 'comedor-tornillo',
    name: 'Comedor 6 Sillas Tornillo · 180 cm',
    category: 'Comedor y Cocina',
    dimensions: '180 × 95 cm',
    leadTime: 'Entrega inmediata',
    price: 2150,
    compareAtPrice: 2450,
    material: 'Madera tornillo maciza con sillas tapizadas de alto tránsito.',
    image: '/src/assets/images/peru_comedor_6_sillas_1795801823110.jpg',
    alt: 'Juego de comedor rectangular para 6 personas en madera natural con asientos tapizados',
    variants: ['6 Sillas · Tornillo', '4 Sillas · Tornillo', '8 Sillas · Cedro'],
    swatches: [
      SWATCH_PRESETS.base('natural', 'Madera Natural', '#C2A078'),
      SWATCH_PRESETS.nogal('nogal', 'Nogal', '#6E4F38'),
      SWATCH_PRESETS.miel('miel', 'Miel', '#B88450'),
    ],
  },
  {
    id: 'dormitorio-capitone',
    name: 'Dormitorio Capitoné · 2 Plazas',
    category: 'Dormitorios',
    dimensions: '135 × 190 cm',
    leadTime: 'Fabricación 5 días',
    price: 1690,
    material: 'Tarima reforzada, cabecera vertical y 2 veladores a juego.',
    image: '/src/assets/images/peru_dormitorio_2plazas_1795801824004.jpg',
    alt: 'Cama moderna con cabecera tapizada vertical en tono topo y veladores de madera',
    variants: ['2 Plazas', '1.5 Plazas', 'Queen'],
    swatches: [
      SWATCH_PRESETS.base('topo', 'Lino Topo', '#9E9388'),
      SWATCH_PRESETS.azulAcero('acero', 'Azul Acero', '#4F6575'),
      SWATCH_PRESETS.carbon('grafito', 'Grafito', '#3E3E3B'),
      SWATCH_PRESETS.blanco('marfil', 'Marfil', '#EAE7E1'),
    ],
  },
  {
    id: 'sofa-cama',
    name: 'Sofá Cama Reclinable · 190 cm',
    category: 'Salas',
    dimensions: '190 × 95 cm',
    leadTime: 'Entrega inmediata',
    price: 1090,
    compareAtPrice: 1290,
    material: 'Sistema abatible de 3 posiciones en tela antifluidos.',
    image: '/src/assets/images/peru_sofa_cama_1795804726143.jpg',
    alt: 'Sofá cama moderno tipo futón en tela gris con patas de madera natural',
    variants: ['Lino Antifluidos', 'Microfibra'],
    swatches: [
      SWATCH_PRESETS.base('gris', 'Gris Piedra', '#9B9A96'),
      SWATCH_PRESETS.camel('camel', 'Camel', '#C49A6C'),
      SWATCH_PRESETS.olivo('olivo', 'Olivo', '#6D7D67'),
      SWATCH_PRESETS.carbon('carbon', 'Carbón', '#383835'),
    ],
  },
  {
    id: 'alacena-cocina',
    name: 'Alacena de Cocina · 120 cm',
    category: 'Comedor y Cocina',
    dimensions: '120 × 185 cm',
    leadTime: 'Entrega inmediata',
    price: 680,
    compareAtPrice: 790,
    material: 'Melamina 18mm con espacio para microondas y 4 puertas.',
    image: '/src/assets/images/peru_alacena_cocina_1795804726034.jpg',
    alt: 'Mueble alacena repostero de cocina en blanco mate y madera con espacio para microondas',
    variants: ['120 cm · Completa', '90 cm · Compacta'],
    swatches: [
      SWATCH_PRESETS.base('roble-blanco', 'Roble y Blanco', '#DDD6CA'),
      SWATCH_PRESETS.nogal('nogal', 'Nogal', '#6E4F38'),
      SWATCH_PRESETS.carbon('grafito', 'Grafito', '#3D3D3A'),
    ],
  },
  {
    id: 'ropero-4-puertas',
    name: 'Ropero 4 Puertas 2 Cajones · 160 cm',
    category: 'Dormitorios',
    dimensions: '160 × 205 cm',
    leadTime: 'Fabricación 6 días',
    price: 1450,
    compareAtPrice: 1650,
    material: 'Melamina Pelikano 18mm con repisas internas y 2 cajones amplios.',
    image: '/src/assets/images/peru_ropero_moderno_1795801824218.jpg',
    interiorImage: '/src/assets/images/peru_ropero_interior_1795804382838.jpg',
    alt: 'Ropero moderno de 4 puertas combinando madera clara y blanco mate',
    variants: ['4 Puertas (160 cm)', '3 Puertas (120 cm)', 'Con Espejo'],
    swatches: [
      SWATCH_PRESETS.base('roble-tiza', 'Roble y Tiza', '#D4C3AD'),
      SWATCH_PRESETS.nogal('cedro', 'Cedro Oscuro', '#78563C'),
      SWATCH_PRESETS.blanco('blanco-total', 'Blanco Mate', '#EAE7E1'),
    ],
  },
  {
    id: 'rack-entretenimiento',
    name: 'Centro de TV Listonado · 180 cm',
    category: 'Salas',
    dimensions: '180 × 38 cm',
    leadTime: 'Entrega inmediata',
    price: 1290,
    material: 'Melamina de 18mm con listones de madera y cierre suave.',
    image: '/src/assets/images/peru_rack_tv_1795801824350.jpg',
    alt: 'Centro de entretenimiento para TV con panel listonado en madera y cajones blancos',
    variants: ['Hasta 65" · Completo', 'Hasta 55" · Base'],
    swatches: [
      SWATCH_PRESETS.base('roble-blanco', 'Roble y Blanco', '#CBB192'),
      SWATCH_PRESETS.nogal('nogal-negro', 'Nogal', '#5E4B3C'),
      SWATCH_PRESETS.carbon('grafito', 'Grafito', '#42423F'),
    ],
  },
  {
    id: 'comoda-6-cajones',
    name: 'Cómoda 6 Cajones · 110 cm',
    category: 'Dormitorios',
    dimensions: '110 × 85 cm',
    leadTime: 'Entrega inmediata',
    price: 790,
    material: 'Correderas telescópicas pesadas en melamina y madera.',
    image: '/src/assets/images/peru_comoda_cajones_1795804726485.jpg',
    alt: 'Cómoda moderna de 6 cajones en madera clara con frentes blancos',
    variants: ['Solo Cómoda', 'Cómoda + Espejo'],
    swatches: [
      SWATCH_PRESETS.base('roble-blanco', 'Roble y Blanco', '#D9CEBF'),
      SWATCH_PRESETS.nogal('nogal', 'Nogal', '#6E4F38'),
      SWATCH_PRESETS.blanco('blanco', 'Blanco Mate', '#EAE7E1'),
    ],
  },
  {
    id: 'mesa-centro-travertino',
    name: 'Mesa de Centro Redonda · 95 cm',
    category: 'Salas',
    dimensions: 'Ø 95 × 34 cm',
    leadTime: 'Entrega inmediata',
    price: 490,
    compareAtPrice: 580,
    material: 'Base cónica en madera y tablero de piedra travertino o melamina.',
    image: '/src/assets/images/product_mesa_centro_1795796279303.jpg',
    alt: 'Mesa de centro redonda en piedra beige con base cónica de madera',
    variants: ['95 cm · Travertino', '80 cm · Madera'],
    swatches: [
      SWATCH_PRESETS.base('travertino', 'Travertino', '#D8CFC2'),
      SWATCH_PRESETS.nogal('nogal', 'Roble Oscuro', '#6E4F38'),
      SWATCH_PRESETS.carbon('grafito', 'Grafito', '#3D3D3A'),
    ],
  },
  {
    id: 'escritorio-estudio',
    name: 'Escritorio Home Office · 120 cm',
    category: 'Estudio y Entrada',
    dimensions: '120 × 60 cm',
    leadTime: 'Entrega inmediata',
    price: 450,
    compareAtPrice: 540,
    material: 'Tablero de 18mm con 2 cajones y estructura metálica negra.',
    image: '/src/assets/images/peru_escritorio_estudio_1795804726663.jpg',
    alt: 'Escritorio moderno de madera con dos cajones y patas metálicas negras',
    variants: ['120 × 60 cm', '140 × 60 cm'],
    swatches: [
      SWATCH_PRESETS.base('nogal-negro', 'Nogal y Negro', '#8D6949'),
      SWATCH_PRESETS.miel('roble', 'Roble Claro', '#C6A37B'),
      SWATCH_PRESETS.blanco('blanco', 'Blanco y Negro', '#EAE7E1'),
    ],
  },
  {
    id: 'zapatera-banca',
    name: 'Zapatera Banca Recibidor · 90 cm',
    category: 'Estudio y Entrada',
    dimensions: '90 × 45 cm',
    leadTime: 'Fabricación 4 días',
    price: 360,
    material: 'Capacidad para 10 pares con cojín tapizado lavable superior.',
    image: '/src/assets/images/peru_zapatera_banca_1795804727495.jpg',
    alt: 'Zapatera banca de madera listonada con cojín superior para recibidor',
    variants: ['90 cm (10 pares)', '120 cm (14 pares)'],
    swatches: [
      SWATCH_PRESETS.base('natural', 'Roble Natural', '#C8AC88'),
      SWATCH_PRESETS.nogal('nogal', 'Nogal', '#6E4F38'),
      SWATCH_PRESETS.carbon('carbon', 'Carbón', '#3E3E3B'),
    ],
  },
  {
    id: 'poltrona-nube',
    name: 'Poltrona Curva Nube',
    category: 'Salas',
    dimensions: '76 × 82 cm',
    leadTime: 'Entrega inmediata',
    price: 980,
    material: 'Estructura en madera sólida curvada y cojines en bouclé.',
    image: '/src/assets/images/product_sillon_nube_1795796279077.jpg',
    alt: 'Sillón poltrona de madera curvada con cojines en tela bouclé marfil',
    variants: ['Bouclé', 'Lino Lavado'],
    swatches: [
      SWATCH_PRESETS.base('marfil', 'Marfil', '#EAE5DC'),
      SWATCH_PRESETS.camel('arena', 'Camel', '#C49A6C'),
      SWATCH_PRESETS.olivo('olivo', 'Olivo', '#6D7D67'),
      SWATCH_PRESETS.carbon('grafito', 'Grafito', '#3E3E3B'),
    ],
  },
];

export const FEATURED_OBJECT: Product = {
  id: 'lampara-piedra',
  name: 'Lámpara Piedra',
  category: 'Objetos',
  dimensions: 'Ø 32 × 52 cm',
  leadTime: 'Entrega inmediata',
  price: 360,
  material: 'Base cilíndrica en travertino natural y pantalla de lino.',
  image: '/src/assets/images/product_lampara_piedra_1795796281158.jpg',
  alt: 'Lámpara de mesa con base cilíndrica de travertino natural y pantalla de lino cálido',
  variants: ['Estándar (52 cm)'],
  swatches: [
    SWATCH_PRESETS.base('crudo', 'Travertino Crudo', '#D9D0C1'),
    SWATCH_PRESETS.camel('arena-mate', 'Arena Mate', '#C7BDAE'),
    SWATCH_PRESETS.carbon('basalto', 'Basalto', '#474642'),
  ],
};

export const ALL_PRODUCTS: Product[] = [...CATALOG_PRODUCTS, FEATURED_OBJECT];
