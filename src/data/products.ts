export type ProductCategory =
  | 'Mobiliario Montessori'
  | 'Movimiento Pikler'
  | 'Juegos Didácticos'
  | 'Personalizados y Centros';

export type WoodPlateKind =
  | 'silla-mesa'
  | 'arco-pikler'
  | 'barra-equilibrio'
  | 'ludo'
  | 'gato'
  | 'cajas-grabadas'
  | 'centros-educativos';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  dimensions: string;
  material: string;
  priceLabel: string;
  leadTime: string;
  ageRange: string;
  description: string;
  highlights: string[];
  allowEngraving: boolean;
  allowCustomSize: boolean;
  imageUrl?: string;
  plateKind?: WoodPlateKind;
}

export const WORKSHOP_WHATSAPP_NUMBER = '56984201930';
export const WORKSHOP_INSTAGRAM_HANDLE = '@papa.gepetto';
export const WORKSHOP_INSTAGRAM_URL = 'https://www.instagram.com/papa.gepetto/';

export const CATEGORIES: ('Todos' | ProductCategory)[] = [
  'Todos',
  'Mobiliario Montessori',
  'Movimiento Pikler',
  'Juegos Didácticos',
  'Personalizados y Centros',
];

export const FINISH_OPTIONS = [
  { id: 'natural', label: 'Madera natural sellada', swatch: '#D6AE7B' },
  { id: 'lino', label: 'Lino cálido al agua', swatch: '#EFE7DA' },
  { id: 'bosque', label: 'Acentos verde bosque', swatch: '#4A6B5D' },
  { id: 'terracota', label: 'Acentos terracota suave', swatch: '#C96B4B' },
] as const;

export const PRODUCTS: Product[] = [
  {
    id: 'cama-montessori',
    name: 'Cama Montessori',
    category: 'Mobiliario Montessori',
    dimensions: '140 × 70 × 38 cm (Transición) · También 1 plaza',
    material: 'Pino insigne cepillado y sellador al agua no tóxico',
    priceLabel: 'Desde $145.000 CLP',
    leadTime: '12 a 15 días hábiles',
    ageRange: '1 a 7 años',
    description:
      'Diseño a ras de suelo con barandas laterales redondeadas que entregan autonomía segura para subir y bajar sin riesgos. Incluye somier ventilado de madera sólida.',
    highlights: [
      'Cantos redondeados y lijado suave al tacto',
      'Baranda desmontable a medida que crece',
      'Fabricación adaptable a colchón de cuna o 1 plaza',
    ],
    allowEngraving: true,
    allowCustomSize: true,
    imageUrl: '/src/assets/images/cama_montessori_madera_1796092802250.jpg',
  },
  {
    id: 'torre-aprendizaje',
    name: 'Torre de Aprendizaje',
    category: 'Mobiliario Montessori',
    dimensions: '42 × 42 × 90 cm · Plataforma en 3 alturas',
    material: 'Terciado mueblería 18 mm + tarugos de pino y laca al agua',
    priceLabel: 'Desde $78.000 CLP',
    leadTime: '7 a 10 días hábiles',
    ageRange: '18 meses a 5 años',
    description:
      'Pensada para que niños y niñas alcancen el mesón de la cocina o el lavamanos de forma estable y segura, participando en las rutinas diarias junto a la familia.',
    highlights: [
      'Base amplia antivuelco con topes estabilizadores',
      '3 niveles de altura regulables sin herramientas',
      'Barra trasera de contención removible',
    ],
    allowEngraving: true,
    allowCustomSize: false,
    imageUrl: '/src/assets/images/torre_aprendizaje_madera_1796092802313.jpg',
  },
  {
    id: 'set-silla-mesa',
    name: 'Set Silla y Mesa Infantil',
    category: 'Mobiliario Montessori',
    dimensions: 'Mesa 60 × 45 × 48 cm · Silla asiento 26 cm',
    material: 'Pino natural cepillado + cubierta en terciado y cera vegetal',
    priceLabel: 'Desde $68.000 CLP',
    leadTime: '7 a 10 días hábiles',
    ageRange: '1 a 6 años',
    description:
      'Espacio propio a su altura para dibujar, leer, armar rompecabezas o tomar once. Proporciones cómodas que favorecen una postura erguida sin forzar la espalda.',
    highlights: [
      'Opción de sumar una segunda silla para hermanos',
      'Cubierta fácil de limpiar con paño húmedo',
      'Esquinas completamente redondeadas',
    ],
    allowEngraving: true,
    allowCustomSize: true,
    plateKind: 'silla-mesa',
  },
  {
    id: 'triangulo-pikler',
    name: 'Triángulo Pikler',
    category: 'Movimiento Pikler',
    dimensions: '75 × 65 × 70 cm · Plegable',
    material: 'Terciado mueblería 18 mm y varillas de madera sólida',
    priceLabel: 'Desde $85.000 CLP',
    leadTime: '7 a 12 días hábiles',
    ageRange: '10 meses a 5 años',
    description:
      'Estructura de escalada libre basada en la pedagogía Pikler. Acompaña el desarrollo motor grueso, la coordinación y la confianza corporal a su propio ritmo.',
    highlights: [
      'Sistema plegable con perillas seguras para guardar',
      'Barrotes firmes que no giran al sujetarse',
      'Opción de agregar rampa deslizable / escalada',
    ],
    allowEngraving: false,
    allowCustomSize: false,
    imageUrl: '/src/assets/images/movimiento_pikler_madera_1796092804855.jpg',
  },
  {
    id: 'arco-pikler',
    name: 'Arco Pikler',
    category: 'Movimiento Pikler',
    dimensions: '85 × 50 × 45 cm',
    material: 'Terciado 18 mm + varillas de madera natural lijadas a mano',
    priceLabel: 'Desde $69.000 CLP',
    leadTime: '7 a 10 días hábiles',
    ageRange: '1 a 5 años',
    description:
      'Pieza versátil de movimiento libre: sirve como trepador, túnel de paso o balancín suave al voltearlo (con cojín opcional). Ideal para interior.',
    highlights: [
      'Curvatura estudiada para evitar atrapamientos',
      'Compatible con rampa de equilibrio Pikler',
      'Madera libre de barnices tóxicos',
    ],
    allowEngraving: true,
    allowCustomSize: false,
    plateKind: 'arco-pikler',
  },
  {
    id: 'barra-equilibrio',
    name: 'Barra de Equilibrio',
    category: 'Movimiento Pikler',
    dimensions: '120 × 12 × 10 cm (por tramo con conectores)',
    material: 'Madera sólida cepillada de pino y conectores encajables',
    priceLabel: 'Desde $45.000 CLP',
    leadTime: '5 a 8 días hábiles',
    ageRange: '2 a 7 años',
    description:
      'Circuito modular de vigas bajas para armar recorridos rectos o en zigzag en el living o sala de terapia. Fomenta el equilibrio y la propiocepción.',
    highlights: [
      'Encaje firme sin tornillos expuestos',
      'Altura baja y segura para interior o jardín',
      'Ampliable con tramos adicionales',
    ],
    allowEngraving: false,
    allowCustomSize: true,
    plateKind: 'barra-equilibrio',
  },
  {
    id: 'cocinita-madera',
    name: 'Cocinita de Madera',
    category: 'Juegos Didácticos',
    dimensions: '75 × 35 × 92 cm',
    material: 'Terciado mueblería + pino y pintura acrílica al agua infantil',
    priceLabel: 'Desde $135.000 CLP',
    leadTime: '12 a 15 días hábiles',
    ageRange: '2 a 7 años',
    description:
      'Cocinita artesanal para juego simbólico con perillas giratorias, puerta con cierre suave, repisa superior y lavaplatos desmontable.',
    highlights: [
      'Colores personalizables al agua (terracota, bosque o natural)',
      'Puertas con bisagras seguras para dedos pequeños',
      'Incluye cucharón y ollita de madera de regalo',
    ],
    allowEngraving: true,
    allowCustomSize: true,
    imageUrl: '/src/assets/images/cocinita_madera_artesanal_1796092803699.jpg',
  },
  {
    id: 'juego-ludo',
    name: 'Juego Ludo en Madera',
    category: 'Juegos Didácticos',
    dimensions: '34 × 34 × 2 cm · 16 fichas y dado',
    material: 'Madera sólida sellada + pintura al agua no tóxica',
    priceLabel: 'Desde $28.000 CLP',
    leadTime: '4 a 6 días hábiles',
    ageRange: '4 años en adelante',
    description:
      'Clásico tablero familiar fabricado para durar generaciones. Fichas torneadas cómodas de tomar y colores cálidos pintados a mano.',
    highlights: [
      'Bolsa de tela cruda para guardar fichas',
      'Ideal para tardes en familia o regalo con sentido',
      'Posibilidad de grabar apellido familiar al reverso',
    ],
    allowEngraving: true,
    allowCustomSize: false,
    plateKind: 'ludo',
  },
  {
    id: 'juego-gato',
    name: 'Juego del Gato artesanal',
    category: 'Juegos Didácticos',
    dimensions: '18 × 18 × 2,5 cm · 9 piezas encajables',
    material: 'Pino natural cepillado terminado con aceite y cera de abeja',
    priceLabel: 'Desde $16.000 CLP',
    leadTime: '3 a 5 días hábiles',
    ageRange: '3 años en adelante',
    description:
      'Tablero compacto de madera cálida con piezas gruesas de X y O fáciles de manipular. Perfecto para llevar de viaje o tener sobre la mesa de centro.',
    highlights: [
      'Piezas grandes seguras y agradables al tacto',
      'Acabado orgánico con cera de abeja chilena',
      'Disponible en sets por mayor para recuerdos o jardines',
    ],
    allowEngraving: true,
    allowCustomSize: false,
    plateKind: 'gato',
  },
  {
    id: 'cajas-grabadas',
    name: 'Cajas Grabadas Personalizadas',
    category: 'Personalizados y Centros',
    dimensions: '30 × 20 × 15 cm · Medidas a pedido',
    material: 'Madera de pino y terciado · Cera natural y grabado fino',
    priceLabel: 'Desde $24.000 CLP',
    leadTime: '5 a 7 días hábiles',
    ageRange: 'Todas las edades',
    description:
      'Cajas guardatesoros, cajones de nacimiento o baúles de juguetes con el nombre, fecha o ilustración que elijas grabada directamente en la madera.',
    highlights: [
      'Grabado personalizado sin costo adicional en tapa',
      'Asas caladas suaves para transportar fácilmente',
      'Opción con tapa corredera o bisagra suave',
    ],
    allowEngraving: true,
    allowCustomSize: true,
    plateKind: 'cajas-grabadas',
  },
  {
    id: 'equipamiento-centros',
    name: 'Equipamiento para Jardines y Terapia Ocupacional',
    category: 'Personalizados y Centros',
    dimensions: 'Medidas y módulos adaptados a cada sala',
    material: 'Maderas seleccionadas de alto tráfico + terminación al agua',
    priceLabel: 'Valor según proyecto',
    leadTime: '15 a 25 días hábiles',
    ageRange: 'Sala cuna, jardín y clínica',
    description:
      'Trabajamos junto a educadoras de párvulos y terapeutas ocupacionales para diseñar estanterías bajas Montessori, rampas, circuitos motores y mobiliario resistente.',
    highlights: [
      'Descuentos por volumen y cotización formal con boleta/factura',
      'Asesoría en medidas según normativa y flujo de sala',
      'Despacho coordinado a jardines y centros en todo Chile',
    ],
    allowEngraving: true,
    allowCustomSize: true,
    plateKind: 'centros-educativos',
  },
];

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${WORKSHOP_WHATSAPP_NUMBER}?text=${encoded}`;
}

export function buildProductQuoteMessage(params: {
  productName: string;
  finish?: string;
  customSize?: string;
  engraving?: string;
}): string {
  const lines = [
    `Hola Papá Gepetto, me gustaría cotizar: *${params.productName}*.`,
  ];
  if (params.finish) {
    lines.push(`• Terminación de interés: ${params.finish}`);
  }
  if (params.customSize && params.customSize.trim()) {
    lines.push(`• Medidas o detalle: ${params.customSize.trim()}`);
  }
  if (params.engraving && params.engraving.trim()) {
    lines.push(`• Personalización / grabado: ${params.engraving.trim()}`);
  }
  lines.push('¿Me podrían contar sobre disponibilidad, plazo de entrega y envío? ¡Gracias!');
  return lines.join('\n');
}
