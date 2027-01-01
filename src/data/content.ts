export type RoleId =
  | 'musicos'
  | 'batuteras'
  | 'cuerpo-de-baile'
  | 'madrinas'
  | 'color-guards';

export type RoleGroup = 'music' | 'uniform' | 'guard';

export interface Role {
  id: RoleId;
  name: string;
  group: RoleGroup;
  span: 'featured' | 'guard' | 'uniform';
  label: string;
  short: string;
  details: string[];
  image: string;
  alt: string;
}

export type PhaseId = 'school' | 'official';

export interface Phase {
  id: PhaseId;
  name: string;
  schedule: string;
  title: string;
  copy: string;
  bullets: string[];
  image: string;
  alt: string;
}

export interface PhilosophyPillar {
  id: 'razon' | 'religion' | 'amor';
  name: string;
  quote: string;
  example: string;
}

export interface Leader {
  id: string;
  role: string;
  name?: string;
  phrase: string;
  image: string;
  alt: string;
}

export type StoryTagKind = 'baile' | 'musica' | 'general';

export interface Story {
  id: string;
  title: string;
  tag: string;
  kind: StoryTagKind;
  caption: string;
  image: string;
  alt: string;
}

export type MusicCategoryId = 'madera' | 'metal' | 'percusion';

export interface MusicianVideo {
  id: string;
  category: MusicCategoryId;
  label: string;
  detail: string;
  src: string;
  poster: string;
}

export interface MusicSubcategory {
  id: MusicCategoryId;
  name: string;
  description: string;
}

export interface PillarMediaItem {
  id: string;
  src: string;
  label: string;
  alt: string;
}

export interface AltoMandoMember {
  id: string;
  role: string;
  name: string;
  phrase?: string;
  image: string;
  alt: string;
}

import { ASSET_FILES } from 'virtual:mabs-assets';

const PHOTO_EXTS = ['.jpeg', '.jpg', '.png', '.webp', '.avif', '.gif'];
const assetSet = new Set(ASSET_FILES.map((file) => file.toLowerCase()));

/** Si depositaste una foto real (.jpeg/.jpg/.png/.webp) con el mismo nombre base, la usa en vez del SVG placeholder. */
const asset = (file: string) => {
  const dot = file.lastIndexOf('.');
  const ext = dot > -1 ? file.slice(dot).toLowerCase() : '';
  if (ext === '.svg' || !ext) {
    const stem = dot > -1 ? file.slice(0, dot) : file;
    for (const photoExt of PHOTO_EXTS) {
      const candidate = `${stem}${photoExt}`;
      if (assetSet.has(candidate.toLowerCase())) {
        return `${import.meta.env.BASE_URL}assets/${candidate}`;
      }
    }
  }
  return `${import.meta.env.BASE_URL}assets/${file}`;
};

export const BRAND = {
  name: 'M.A.B.S.',
  fullName: 'María Auxiliadora Banda Show',
  city: 'Mérida, estado Mérida, Venezuela',
  crest: asset('escudo-mabs.svg'),
  heroVideoPoster: asset('hero-desfile.svg'),
  /** Set to a real .mp4 path to enable looping background video. */
  heroVideoSrc: '',
};

/** Número oficial de WhatsApp en formato internacional (ej: 584241234567). */
export const WHATSAPP_NUMBER = '584247805764';
/** Enlace real del Canal de WhatsApp de la banda. */
export const WHATSAPP_CHANNEL_URL = 'https://whatsapp.com/channel/0029VbBioLo002T5jlXzm12m';

export const NAV_LINKS = [
  { href: '#roles', label: 'Roles' },
  { href: '#ruta', label: 'Tu ruta' },
  { href: '#filosofia', label: 'Filosofía' },
  { href: '#liderazgo', label: 'Liderazgo' },
  { href: '#comunidad', label: 'Comunidad' },
];

export const ROLES: Role[] = [
  {
    id: 'musicos',
    name: 'Músicos',
    group: 'music',
    span: 'featured',
    label: 'Viento y percusión',
    short: 'Tres subcategorías para que encuentres tu sonido: vientos madera, vientos metal y percusión. Se aprende desde cero, compás por compás.',
    details: [
      'Ensayo de formación los miércoles, 2:00 PM – 4:00 PM.',
      'Orientación de instrumento y partitura base desde el primer día.',
      'Sin lectura musical previa: se enseña de oído, con ritmo y acompañamiento.',
    ],
    image: asset('musicos-ensayo.svg'),
    alt: 'Placeholder de foto de ensayo de músicos en la Escuela de Formación',
  },
  {
    id: 'color-guards',
    name: 'Color Guards',
    group: 'guard',
    span: 'guard',
    label: 'Banderas y gala',
    short: 'Banderas, estandartes y movimiento escénico que abren cada presentación con precisión y presencia.',
    details: [
      'Trabajo de manejo de bandera, giros y formación en cancha.',
      'Detalle de gala en azul marino iluminado con oro.',
      'Se ensaya junto al resto de la formación desde el primer miércoles.',
    ],
    image: asset('color-guards.svg'),
    alt: 'Placeholder visual de Color Guards con banderas y detalles en oro',
  },
  {
    id: 'batuteras',
    name: 'Batuteras',
    group: 'uniform',
    span: 'uniform',
    label: 'Uniforme · Batuta',
    short: 'Batuta, giro y sincronía con la percusión.',
    details: [
      'Práctica de giro, lanzamientos básicos y entradas.',
      'Trabajo en equipo con el frente de la formación.',
      'Se empieza desde los fundamentos, sin nivel previo.',
    ],
    image: asset('uniforme-batuteras.svg'),
    alt: 'Placeholder de referencia de uniforme de Batuteras',
  },
  {
    id: 'cuerpo-de-baile',
    name: 'Cuerpo de Baile',
    group: 'uniform',
    span: 'uniform',
    label: 'Uniforme · Compañía',
    short: 'Una compañía grande dividida en dos grupos: uno trabaja manos libres e insignia con precisión, y otro sale en presentaciones con pompones llenando la cancha de energía.',
    details: [
      'Grupo de manos libres: banderas de mano, manejo de insignia y marcas al ritmo de la banda.',
      'Grupo de pompones: coreografía y presencia escénica que enciende cada presentación.',
      'No necesitas experiencia previa; aquí aprendes desde cero y encuentras tu lugar en la compañía.',
    ],
    image: asset('uniforme-pomponeras.svg'),
    alt: 'Placeholder de referencia de uniforme del Cuerpo de Baile',
  },
  {
    id: 'madrinas',
    name: 'Madrinas',
    group: 'uniform',
    span: 'uniform',
    label: 'Uniforme · Hermandad',
    short: 'Acompañamiento, orden de formación y apoyo a cada integrante.',
    details: [
      'Rol de guiado dentro y fuera de la cancha.',
      'Banda de distinción y referencia de uniforme.',
      'Ideal para quien quiere pertenecer sin estar al frente.',
    ],
    image: asset('uniforme-madrinas.svg'),
    alt: 'Placeholder de referencia de uniforme de Madrinas',
  },
];

export const PHASES: Record<PhaseId, Phase> = {
  school: {
    id: 'school',
    name: 'Escuela de Formación',
    schedule: 'Miércoles · 2:00 PM – 4:00 PM',
    title: 'Aquí se aprende desde cero, sin miedo a equivocarse.',
    copy: 'Dos horas cada miércoles para conocer el instrumento o el rol, practicar el ritmo y hacerte parte del grupo. Ensayo cotidiano, cercano y con paciencia.',
    bullets: [
      'Sin audición ni experiencia previa.',
      'Formación por niveles con guía de los directivos.',
      'Primer punto de contacto antes de entrar a la Banda Show Oficial.',
    ],
    image: asset('fase-formacion.jpeg'),
    alt: 'Ensayo cotidiano de la Escuela de Formación',
  },
  official: {
    id: 'official',
    name: 'Banda Show Oficial',
    schedule: 'Jueves a Sábado · 2:00 PM – 5:00 PM',
    title: 'De la formación a la calle: el desfile ya es tuyo.',
    copy: 'Tres días de ensayo de gala para afinar la coreografía, el sonido y la presencia escénica. Uniforme, insignia y formación completa para cada presentación en Mérida, Venezuela.',
    bullets: [
      'Insignia dorada de la Banda Show Oficial.',
      'Ensayos de formación, desfile y presentación pública.',
      'Pertenencia plena al grupo y a sus actividades.',
    ],
    image: asset('fase-gala.svg'),
    alt: 'Placeholder de gala de la Banda Show Oficial',
  },
};


export const MUSIC_SUBCATEGORIES: MusicSubcategory[] = [
  { id: 'madera', name: 'Vientos Madera', description: 'Melodía y color: el frente que canta en la marcha.' },
  { id: 'metal', name: 'Vientos Metal', description: 'Potencia y brillo para que la banda suene alto y claro.' },
  { id: 'percusion', name: 'Percusión', description: 'El pulso de la manada: marca el compás de toda la formación.' },
];

/** 12 videos de instrumentos. Coloca los .mp4 en public/assets/videos/ con estos nombres. */
export const MUSICIAN_VIDEOS: MusicianVideo[] = [
  { id: 'saxofones', category: 'madera', label: 'Saxofones', detail: 'Soprano, alto y tenor', src: asset('videos/saxofones.mp4'), poster: asset('poster-saxofones.svg') },
  { id: 'clarinetes', category: 'madera', label: 'Clarinetes', detail: 'Línea melódica y apoyo armónico', src: asset('videos/clarinetes.mp4'), poster: asset('poster-clarinetes.svg') },
  { id: 'flautas', category: 'madera', label: 'Flautas', detail: 'Brillo y color en la melodía', src: asset('videos/flautas.mp4'), poster: asset('poster-flautas.svg') },
  { id: 'trompetistas', category: 'metal', label: 'Trompetistas', detail: 'Ataque, brillo y protagonismo', src: asset('videos/trompetistas.mp4'), poster: asset('poster-trompetas.svg') },
  { id: 'trombonistas', category: 'metal', label: 'Trombonistas', detail: 'Cuerpo y fuerza en la armonía', src: asset('videos/trombonistas.mp4'), poster: asset('poster-trombones.svg') },
  { id: 'bombos', category: 'percusion', label: 'Bombos', detail: 'Base grave y corazón del pulso', src: asset('videos/bombos.mp4'), poster: asset('poster-bombos.svg') },
  { id: 'guiras', category: 'percusion', label: 'Güiras', detail: 'Textura y ritmo constante', src: asset('videos/guiras.mp4'), poster: asset('poster-guiras.svg') },
  { id: 'redoblantes', category: 'percusion', label: 'Redoblantes', detail: 'Precisión y comando rítmico', src: asset('videos/redoblantes.mp4'), poster: asset('poster-redoblantes.svg') },
  { id: 'penta', category: 'percusion', label: 'Penta', detail: 'Toms en marcha con potencia', src: asset('videos/penta.mp4'), poster: asset('poster-penta.svg') },
  { id: 'timbal', category: 'percusion', label: 'Timbal', detail: 'Golpes de acento y remate', src: asset('videos/timbal.mp4'), poster: asset('poster-timbal.svg') },
  { id: 'platillos', category: 'percusion', label: 'Platillos', detail: 'Brillo y corte en cada golpe', src: asset('videos/platillos.mp4'), poster: asset('poster-platillos.svg') },
  { id: 'panderetas', category: 'percusion', label: 'Panderetas', detail: 'Color y movimiento en el ritmo', src: asset('videos/panderetas.mp4'), poster: asset('poster-panderetas.svg') },
];
export const PHILOSOPHY: PhilosophyPillar[] = [
  {
    id: 'razon',
    name: 'Razón',
    quote: 'Paciencia, no gritos.',
    example: 'Un compás nuevo se repite despacio, hasta que cada persona lo sienta. Se corrige con calma y se celebra el avance, nunca se apura a nadie frente al grupo.',
  },
  {
    id: 'religion',
    name: 'Religión',
    quote: 'Propósito y valores.',
    example: 'Cada ensayo empieza y termina con respeto: puntualidad, palabra cumplida y cuidado de quien está a tu lado. La música también es una forma de servir a la comunidad.',
  },
  {
    id: 'amor',
    name: 'Amor',
    quote: 'Una segunda casa.',
    example: 'Si faltas una semana, alguien te pregunta cómo estás. Si llegas sin saber tocar una nota, alguien se queda a acompañarte hasta que el ritmo salga contigo.',
  },
];


/** Carrusel de fotos de cada pilar (sin videos). Depósita media-razon.jpeg, media-religion.jpeg, media-amor.jpeg, etc. en public/assets/ para reemplazar los placeholders automáticamente. */
export const PHILOSOPHY_MEDIA: Record<PhilosophyPillar['id'], PillarMediaItem[]> = {
  razon: [
    { id: 'razon-f1', src: asset('media-razon.svg'), label: 'Foto · Razón 1', alt: 'Ensayo paso a paso, sin gritos' },
    { id: 'razon-f2', src: asset('fase-formacion.jpeg'), label: 'Foto · Razón 2', alt: 'Formación en la Escuela de Formación' },
    { id: 'razon-f3', src: asset('fase-escuela.svg'), label: 'Foto · Razón 3', alt: 'Acompañamiento paciente durante el ensayo' },
  ],
  religion: [
    { id: 'religion-f1', src: asset('media-religion.svg'), label: 'Foto · Religión 1', alt: 'Momento de respeto y unión antes del ensayo' },
    { id: 'religion-f2', src: asset('hero-desfile.svg'), label: 'Foto · Religión 2', alt: 'Presentación con propósito en comunidad' },
    { id: 'religion-f3', src: asset('fase-gala.svg'), label: 'Foto · Religión 3', alt: 'Valores y disciplina en la Banda Show Oficial' },
  ],
  amor: [
    { id: 'amor-f1', src: asset('media-amor.svg'), label: 'Foto · Amor 1', alt: 'Compañerismo y hermandad en la banda' },
    { id: 'amor-f2', src: asset('reel-4.svg'), label: 'Foto · Amor 2', alt: 'La manada acompañándose en el ensayo' },
    { id: 'amor-f3', src: asset('reel-1.svg'), label: 'Foto · Amor 3', alt: 'La banda como segunda casa' },
  ],
};
export const LEADERS: Leader[] = [
  {
    id: 'dg',
    role: 'Director General',
    name: 'Miguel Zambrano',
    phrase: 'Cuida el rumbo de la banda y que cada puerta siga abierta para quien llega nuevo.',
    image: asset('DG.jpeg'),
    alt: 'Retrato del Director General',
  },
  {
    id: 'dm',
    role: 'Director Musical',
    name: 'Juan Rangel',
    phrase: 'Traduce cada partitura en ritmo comprensible, desde el primer compás hasta el desfile.',
    image: asset('DM.jpeg'),
    alt: 'Retrato del Director Musical',
  },
  {
    id: 'da',
    role: 'Directora Artística',
    name: 'Ines Zambrano',
    phrase: 'Da forma a la puesta en escena, los uniformes y la presencia de cada sección.',
    image: asset('DA.jpeg'),
    alt: 'Retrato de la Directora Artística',
  },
  {
    id: 'am',
    role: 'Alto Mando',
    phrase: 'Acompaña la disciplina, el orden y la hermandad dentro y fuera de la cancha.',
    image: asset('retrato-alto-mando.svg'),
    alt: 'Placeholder de retrato del Alto Mando',
  },
];

export const ALTO_MANDO_MEMBERS: AltoMandoMember[] = [
  { id: 'am-cg', role: 'Comandante General', name: 'Nombre por confirmar', phrase: 'Representa a toda la formación y marca el ejemplo de disciplina, presencia y compromiso en cada presentación.', image: asset('alto-mando-comandante-general.svg'), alt: 'Placeholder de retrato del Comandante General' },
  { id: 'am-scg', role: 'Subcomandante General', name: 'Nombre por confirmar', phrase: 'Apoya la coordinación general de la banda y sostiene el orden de la formación junto al Comandante General.', image: asset('alto-mando-subcomandante-general.svg'), alt: 'Placeholder de retrato del Subcomandante General' },
  { id: 'am-madrinas', role: 'Comandante de Madrinas', name: 'Nombre por confirmar', image: asset('alto-mando-madrinas.svg'), alt: 'Foto de la Comandante de Madrinas' },
  { id: 'am-color-guards', role: 'Comandante de Color Guards', name: 'Nombre por confirmar', image: asset('alto-mando-color-guards.svg'), alt: 'Foto de la Comandante de Color Guards' },
  { id: 'am-cuerpo-baile', role: 'Comandantes del Cuerpo de Baile', name: 'Nombre por confirmar', image: asset('alto-mando-cuerpo-de-baile.svg'), alt: 'Foto de las Comandantes del Cuerpo de Baile' },
  { id: 'am-batuteras', role: 'Comandantes de Batuteras', name: 'Nombre por confirmar', image: asset('alto-mando-batuteras.svg'), alt: 'Foto de las Comandantes de Batuteras' },
  { id: 'am-batutera-mayor', role: 'Batutera Mayor y Auxiliares', name: 'Nombre por confirmar', image: asset('alto-mando-batutera-mayor-auxiliares.svg'), alt: 'Foto de la Batutera Mayor y Auxiliares' },
  { id: 'am-percusion', role: 'Comandante de Percusión', name: 'Nombre por confirmar', image: asset('alto-mando-percusion.svg'), alt: 'Foto de la Comandante de Percusión' },
  { id: 'am-vientos', role: 'Jefes de Fila de los Vientos', name: 'Nombre por confirmar', image: asset('alto-mando-vientos.svg'), alt: 'Foto de los Jefes de Fila de los Vientos' },
];

export const STORIES: Story[] = [
  {
    id: 's1',
    title: 'Desfile',
    tag: 'General',
    kind: 'general',
    caption: 'La formación completa entrando a la calle, con viento y percusión en modo gala.',
    image: asset('reel-1.svg'),
    alt: 'Placeholder de historia vertical del desfile de la banda',
  },
  {
    id: 's2',
    title: 'Batuteras',
    tag: 'Baile',
    kind: 'baile',
    caption: 'Giro, batuta y sincronía: el frente de la banda marcando el ritmo.',
    image: asset('reel-2.svg'),
    alt: 'Placeholder de historia vertical de Batuteras',
  },
  {
    id: 's3',
    title: 'Percusión del primer día',
    tag: 'Música',
    kind: 'musica',
    caption: 'Miércoles de Escuela de Formación: nadie sabía tocar y ya iban compás por compás.',
    image: asset('reel-3.svg'),
    alt: 'Placeholder de historia vertical de percusión del primer día',
  },
  {
    id: 's4',
    title: 'La manada en el ensayo',
    tag: 'General',
    kind: 'general',
    caption: 'Todos en cancha: paciencia, risas y la banda completa acompañándose hasta que sale bien.',
    image: asset('reel-4.svg'),
    alt: 'Placeholder de historia vertical de la banda completa en el ensayo',
  },
  {
    id: 's5',
    title: 'Color Guards',
    tag: 'Baile',
    kind: 'baile',
    caption: 'Apertura de gala: azul marino, oro y banderas en formación.',
    image: asset('reel-5.svg'),
    alt: 'Placeholder de historia vertical de Color Guards',
  },
  {
    id: 's6',
    title: 'Así empieza cada miércoles',
    tag: 'Escuela',
    kind: 'general',
    caption: '2:00 PM en la Escuela de Formación: sin experiencia y con muchas ganas de sonar y brillar.',
    image: asset('reel-6.svg'),
    alt: 'Placeholder de historia vertical de la Escuela de Formación de miércoles',
  },
  {
    id: 's7',
    title: 'Vientos',
    tag: 'Música',
    kind: 'musica',
    caption: 'Madera y metal sonando juntos: saxofones, clarinetes, flautas, trompetas, trombones y tubas.',
    image: asset('reel-vientos.svg'),
    alt: 'Placeholder de historia vertical de sección de vientos',
  },
  {
    id: 's8',
    title: 'Manos Libres',
    tag: 'General',
    kind: 'general',
    caption: 'Banderas de mano e insignia al ritmo de la banda, con presencia y coordinación.',
    image: asset('reel-manos-libres.svg'),
    alt: 'Placeholder de historia vertical de Manos Libres',
  },
  {
    id: 's9',
    title: 'Pomponeras',
    tag: 'Baile',
    kind: 'baile',
    caption: 'Energía, color y coreografía que enciende cada presentación.',
    image: asset('reel-pomponeras.svg'),
    alt: 'Placeholder de historia vertical de Pomponeras',
  },
  {
    id: 's10',
    title: 'Madrinas',
    tag: 'General',
    kind: 'general',
    caption: 'Acompañamiento, orden y hermandad dentro y fuera de la cancha.',
    image: asset('reel-madrinas.svg'),
    alt: 'Placeholder de historia vertical de Madrinas',
  },
];

export const SOCIAL_LINKS = [
  { name: 'Canal de WhatsApp', href: WHATSAPP_CHANNEL_URL, icon: 'whatsapp' as const },
  { name: 'Instagram', href: 'https://www.instagram.com/bandashowmaux.merida?utm_source=ig_web_button_share_sheet&hvrq=ZDNlZDc0MzIxNw==', icon: 'instagram' as const },
  { name: 'TikTok', href: 'https://www.tiktok.com/@mabs.ve?is_from_webapp=1&sender_device=pc', icon: 'tiktok' as const },
];
