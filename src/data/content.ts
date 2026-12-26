// Todo el texto visible del sitio vive acá.

export const meta = {
  title: 'Michelle Banti | Productora audiovisual',
  description:
    'Michelle Banti: productora audiovisual para canales de streaming, periodista digital y creadora de contenido.',
};

export const hero = {
  name: 'Michelle Banti',
  greeting: 'Hola, soy',
  cta: 'Escribime',
  cv: 'Ver CV',
  roles: ['Periodista y productora'],
  tagline:
    'Soy una pensadora multitasking, me encanta ordenar ideas hasta que se vuelven proyectos, aprendo y planifico para que se vuelvan realizables.',
  badge: 'PERIODISMO DIGITAL  ·  PRODUCCIÓN AUDIOVISUAL  ·  ',
  photoAlt: 'Michelle sacándose una selfie con palo de selfie, sonriendo, sobre un fondo beige.',
};

export const about = {
  who: {
    title: 'Quién soy',
    paragraphs: [
      '**Soy perseverante, curiosa, organizada y sociable.** Me gusta motivar y sumar gente a las ideas, disfruto compartir todo lo que aprendo para ayudar a quien sea.',
      'Tengo 26 años, me recibí de **Periodista y productora de contenidos** en Eter.',
      'En 2022 inicié como **CM** de emprendimientos y descubrí que lo mío no era solo administrar cuentas en redes, quería algo más, entonces busqué mi propio rumbo.',

    ],
    // Una por foto de la pila (mismo orden que en About.astro)
    photoAlts: [
      'Selfie de Michelle sonriendo frente a una pared de madera con un cartel luminoso.',
      'Michelle sonriendo con el celular en la mano, en un festival al aire libre.',
      'Selfie de Michelle sonriendo, con anteojos rojos, frente a un cartel naranja.',
      'Michelle con un trofeo y un diploma de "Mejor musicalización" de Alfa Producciones.',
      'Michelle posando con ropa naranja frente a un mural de graffiti colorido.',
    ],
  },
};

export const goal = {
  title: 'Hacia dónde voy',
  text: 'No tengo todas las respuestas sobre lo que vendrá este 2027, pero sí muchas ganas de seguir aprendiendo y descubriendo nuevas oportunidades.',
};

export type Project = {
  id: string;
  title: string;
  tag?: string; // período junto a la línea de marca (opcional)
  paragraphs: string[];
  // Enlace del proyecto (red social): si existe, se muestra "Ver proyecto" con el ícono de Instagram.
  url?: string;
};

export const now = {
  title: 'Dónde estoy',
  visit: 'Ver proyecto',
  projects: [
    {
      id: 'banca',
      title: 'BANCA PRODUCCIONES',
      url: 'https://www.instagram.com/bancaproducciones/',
      paragraphs: [
        'Actualmente trabajo en BANCA Producciones, la productora de eventos que tengo junto a mi socio.',
        'Me ocupo de pensar las fiestas, crear el moodboard, armar la convocatoria de artistas, contacto con el equipo técnico y de la comunicación en redes.',
      ],
    },
  ] satisfies Project[],
};

export const experience = {
  title: 'Mi experiencia',
  playVideo: 'Reproducir video de MercadoLibre',
  goToPhoto: 'Ver foto',
  brandsLabel: 'Marcas con las que trabajé',
  brands: ['Deporfan', 'Fiori Calzature', 'Justa Sport', 'Conexionce'],
  projects: [
    {
      id: 'teatro',
      title: 'LAS MARIPOSAS DE LA OSCURIDAD',
      paragraphs: [
        'Fui directora de producción de la obra de teatro el último sueño de la confederación',
        'Me encargué de organizar las funciones, definir la estrategia de entradas, pagos, casting de artistas y la coordinación del equipo.',
      ],
    },
    {
      id: 'mercadolibre',
      title: 'MercadoLibre',
      tag: '2022 – 2026',
      paragraphs: [
        'Fui Ecommerce Manager en MercadoLibre entre 2022 y 2026, trabajando en tareas de gestión y ejecución dentro de la plataforma. En esos años trabajé en ecommerce y marketing para marcas de indumentaria, calzado y tecnología y aprendí a mirar el contenido desde el lado del público: qué hace que alguien se detenga, confíe y decida.',
      ],
    },
  ] satisfies Project[],
};

export const education = {
  title: 'Mi formación',
  projects: [
    {
      id: 'seminario',
      title: 'Seminario de producción de stream y podcast',
      tag: '14 Nov 2026',
      paragraphs: [
        'Realicé el Seminario intensivo de producción de stream y podcast donde me desempeñé como productora digital, trabajé con un grupo hermoso y armamos juntas “Una copita más”, streaming de charla entre mujeres y copitas de vino.',
      ],
    },
    {
      id: 'eter',
      title: 'Escuela de Comunicación Eter',
      tag: 'Desde 2024',
      paragraphs: [
        'En 2024 me animé a formarme mientras trabajaba: inicié la carrera de Periodismo y Producción de Contenidos y en 2026 realicé el curso de Producción Audiovisual, ambos en Eter. Ahí descubrí que lo mío era producir contenidos.',
      ],
    },
  ] satisfies Project[],
};

export type EterItem = {
  title: string;
  youtubeId: string; // el código de la URL: youtube.com/watch?v=CODIGO
};

export const eterShowcase = {
  label: 'Selección del curso',
  prev: 'Anterior',
  next: 'Siguiente',
  pause: 'Pausar el pase automático',
  resume: 'Reanudar el pase automático',
  goTo: 'Ir al trabajo',
  play: 'Reproducir video',
  // Para sumar un trabajo: agregar un objeto más a este array.
  items: [
    { youtubeId: 'Xv_QW7v9TwI', title: 'Curso de producción audiovisual' },
    { youtubeId: 'HcIQfnndJu4', title: 'Encuentro federal - Taller de Streaming' },
    { youtubeId: 'XeEtgeaUjtg', title: 'Cobertura Digital Premios Emmy - Adolescencia' },
  ] satisfies EterItem[],
  cta: 'Ver todo mi trabajo en ETER',
};

export const contact = {
  title: '¿Hablamos?',
  cta: 'Escribime',
  whatsapp: 'WhatsApp',
  emailLabel: 'Escribime por email',
  copy: 'Copiar email',
  copied: 'Email copiado',
  copyError: 'No se pudo copiar, seleccioná el email',
  whatsappLabel: 'Escribime por WhatsApp',
};

export const footer = {
  text: 'Michelle Alexia Banti · Hecho con amor',
};
