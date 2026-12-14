export type ArticleSection = {
  heading: string;
  paragraphs: string[];
};

export type Article = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  sections: ArticleSection[];
};

export const articles: Article[] = [
  {
    slug: "escuchar-ebm",
    title: "El cuerpo como parte de la máquina",
    category: "EBM",
    excerpt:
      "Una invitación a escuchar el pulso, las repeticiones y los pequeños cambios que hacen que una secuencia cobre vida.",
    sections: [
      {
        heading: "Entrar por el pulso",
        paragraphs: [
          "Hay música que pide una explicación y música que primero pide movimiento. Para esta escucha de EBM proponemos empezar por lo segundo: encontrar el pulso y dejar que la repetición haga su trabajo.",
          "Prestá atención a cómo se relacionan el bombo y el bajo. A veces parecen empujar en la misma dirección; otras, dejan espacios que generan tensión. Una secuencia breve puede sostener toda una pista si cada elemento encuentra su lugar.",
        ],
      },
      {
        heading: "Lo que cambia dentro de lo que se repite",
        paragraphs: [
          "Una apertura de filtro, una percusión que desaparece o una voz que vuelve pueden cambiar la sensación de un fragmento sin modificar su estructura principal. La repetición también sirve para que esos detalles se vuelvan enormes.",
          "En tu próxima escucha, elegí una sola capa y seguí su recorrido. Después volvé al comienzo y buscá otra. El mismo tema puede revelar una arquitectura distinta cada vez.",
        ],
      },
    ],
  },
  {
    slug: "escuchar-power-electronics",
    title: "La tensión también tiene forma",
    category: "Power electronics",
    excerpt:
      "Texturas, silencios y contraste: una propuesta para acercarse al sonido extremo desde una escucha atenta.",
    sections: [
      {
        heading: "Escuchar la textura",
        paragraphs: [
          "Para esta exploración de power electronics, la propuesta es dejar de buscar una melodía que organice todo. Podemos empezar por la textura: un sonido áspero, una frecuencia sostenida o una masa de ruido que cambia lentamente.",
          "Preguntate dónde parece estar ese sonido. ¿Está cerca o lejos? ¿Ocupa todo el espacio o deja huecos? ¿Permanece quieto o da la impresión de estar a punto de romperse?",
        ],
      },
      {
        heading: "El contraste como recorrido",
        paragraphs: [
          "La intensidad no depende solamente del volumen. El paso de una textura densa a un silencio breve puede producir un contraste más fuerte que sumar otra capa de distorsión.",
          "Escuchá a un volumen cómodo y prestá atención a las entradas y las salidas. El recorrido puede aparecer en esos cambios: cuánto dura una tensión, cuándo se interrumpe y qué queda después.",
        ],
      },
    ],
  },
  {
    slug: "paisajes-industriales",
    title: "Una fábrica imaginaria",
    category: "Escucha industrial",
    excerpt:
      "Una sesión para pensar el sonido como espacio: metal, resonancia, distancia y máquinas que solamente existen al escucharlas.",
    sections: [
      {
        heading: "Construir un lugar con sonido",
        paragraphs: [
          "Un golpe metálico puede sugerir una habitación enorme. Una vibración grave puede hacer pensar en una máquina detrás de una pared. No necesitamos ver ese lugar para empezar a imaginarlo.",
          "En esta escucha industrial proponemos prestar atención a la distancia y a la resonancia. Más que identificar qué objeto produjo cada sonido, podemos observar qué espacio parece construir.",
        ],
      },
      {
        heading: "Dejar que aparezca el paisaje",
        paragraphs: [
          "Probá escuchar un fragmento sin mirar la pantalla. Buscá un sonido que funcione como fondo y otro que parezca moverse por delante. La relación entre ambos puede transformar una suma de capas en un paisaje.",
          "Después imaginá qué cambiaría si quitaras uno de esos elementos. A veces la identidad de una pieza está en un detalle pequeño: una vibración irregular, un eco o un golpe que tarda en volver.",
        ],
      },
    ],
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}
