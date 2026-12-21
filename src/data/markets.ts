import type { L } from '../i18n';
import type { Market } from '../types';

// Regulatory notes are deliberately high level and dated: they summarise public
// sources as of October 2026 and are not legal advice. Where a country has no
// settled framework (El Salvador, Honduras) the copy says so instead of guessing.
export const MARKETS_REVIEWED: L = { es: 'octubre de 2026', en: 'October 2026' };

export const MARKETS: Market[] = [
  {
    slug: 'colombia',
    country: { es: 'Colombia', en: 'Colombia' },
    countryCode: 'CO',
    displayTitle: {
      es: ['publicidad para casas de apuestas en', 'colombia.'],
      en: ['advertising for betting operators in', 'colombia.'],
    },
    summary: {
      es: 'Nuestra casa. Desde Bogotá hacemos contenido y publicidad para operadores de apuestas e iGaming: campañas para Wplay y YaJuego con René Higuita y Óscar Córdoba.',
      en: 'Our home turf. From Bogotá we create content and advertising for betting and iGaming operators: campaigns for Wplay and YaJuego with René Higuita and Óscar Córdoba.',
    },
    audience: {
      es: 'El fútbol manda la conversación: Liga BetPlay, Selección y clásicos como Millonarios–Santa Fe o Nacional–Medellín. La audiencia reconoce al instante a la marca que habla como hincha y castiga a la que suena a comercial.',
      en: 'Football drives the conversation: Liga BetPlay, the national team and derbies like Millonarios–Santa Fe or Nacional–Medellín. The audience instantly recognizes a brand that talks like a fan — and punishes the one that sounds like a commercial.',
    },
    regulation: {
      es: 'Coljuegos autoriza y fiscaliza a los operadores de juegos en línea. Colombia fue el primer mercado regulado de apuestas online en Latinoamérica, y la comunicación tiene que hacerse solo para operadores autorizados y con mensajes de juego responsable.',
      en: 'Coljuegos licenses and oversees online gaming operators. Colombia was the first regulated online betting market in Latin America, and communication is only allowed for licensed operators and must carry responsible gaming messages.',
    },
    approach: {
      es: [
        'Territorios de marca de largo aliento, como el "power" de Wplay.',
        'Talento deportivo con guion propio: Higuita y Óscar Córdoba como cómplices, no como caras que leen un texto.',
        'Contenido de producto que se siente cotidiano: recargas, bonos y registro contados como entretenimiento.',
      ],
      en: [
        'Long-running brand territories, like Wplay\'s "power".',
        'Sports talent with a voice of their own: Higuita and Óscar Córdoba as accomplices, not faces reading a script.',
        'Product content that feels everyday: top-ups, bonuses and sign-ups told as entertainment.',
      ],
    },
    faqs: {
      es: [
        { q: '¿Es legal hacer publicidad para casas de apuestas en Colombia?', a: 'Sí, siempre que el operador esté autorizado por Coljuegos y la comunicación incluya mensajes de juego responsable. Trabajamos únicamente con operadores licenciados.' },
        { q: '¿Qué hace una agencia de contenido para operadores de apuestas?', a: 'Construye el territorio de marca y lo convierte en contenido que la audiencia elige ver: campañas con talento deportivo, series de producto, piezas para redes y estrategias de retención — no solo pauta.' },
        { q: '¿Qué casos tienen con operadores colombianos?', a: 'Wplay (plataforma "POWER" con René Higuita, 2019–2023) y YaJuego ("Diversión que Paga" con Óscar Córdoba), además de LUKA, nuestra plataforma de retención con IA.' },
      ],
      en: [
        { q: 'Is betting advertising legal in Colombia?', a: 'Yes, as long as the operator is licensed by Coljuegos and the communication carries responsible gaming messages. We only work with licensed operators.' },
        { q: 'What does a content agency do for betting operators?', a: 'It builds the brand territory and turns it into content the audience chooses to watch: campaigns with sports talent, product series, social-first pieces and retention strategies — not just media buying.' },
        { q: 'What cases do you have with Colombian operators?', a: 'Wplay (the "POWER" platform with René Higuita, 2019–2023) and YaJuego ("Fun that Pays" with Óscar Córdoba), plus LUKA, our AI-powered retention platform.' },
      ],
    },
    caseSlugs: ['wplay-power', 'yajuego-diversion-que-paga', 'luka-app'],
  },
  {
    slug: 'mexico',
    country: { es: 'México', en: 'Mexico' },
    countryCode: 'MX',
    displayTitle: {
      es: ['publicidad para casas de apuestas en', 'méxico.'],
      en: ['advertising for betting operators in', 'mexico.'],
    },
    summary: {
      es: 'Contenido y publicidad para operadores de apuestas e iGaming en México: campañas que entran en la conversación del fútbol y del entretenimiento sin sonar a anuncio.',
      en: 'Content and advertising for betting and iGaming operators in Mexico: campaigns that join the football and entertainment conversation without sounding like an ad.',
    },
    audience: {
      es: 'Liga MX, el Clásico Nacional entre América y Chivas, la NFL y el boxeo comparten pantalla con una audiencia enorme y muy digital. Con más de un centenar de sitios de apuestas autorizados compitiendo, la diferencia no está en la cuota: está en la marca que la gente elige ver.',
      en: 'Liga MX, the Clásico Nacional between América and Chivas, the NFL and boxing share the screen with a huge, highly digital audience. With over a hundred licensed betting sites competing, the difference isn\'t in the odds: it\'s in the brand people choose to watch.',
    },
    regulation: {
      es: 'Las apuestas en línea operan con permisos de la Secretaría de Gobernación (SEGOB) bajo la Ley Federal de Juegos y Sorteos, y cada sitio web debe estar autorizado. En el Congreso hay iniciativas para limitar la publicidad de apuestas en horario familiar, así que conviene diseñar campañas que funcionen en digital, redes y contenido propio.',
      en: 'Online betting operates under permits from the Interior Ministry (SEGOB) under the Federal Gaming and Raffles Law, and every website must be licensed. Congress has bills aiming to restrict betting ads during family viewing hours, so campaigns should be built to work in digital, social and owned content.',
    },
    approach: {
      es: [
        'Plataformas creativas pensadas para digital y redes, menos dependientes de la TV abierta.',
        'Contenido con talento y creadores locales, con lenguaje mexicano y no "neutro".',
        'Comunicación solo para operadores con permiso vigente y mensajes de juego responsable.',
      ],
      en: [
        'Creative platforms built for digital and social, less dependent on broadcast TV.',
        'Content with local talent and creators, in Mexican — not "neutral" — Spanish.',
        'Communication only for operators with a valid permit, with responsible gaming messages.',
      ],
    },
    faqs: {
      es: [
        { q: '¿Se puede hacer publicidad de apuestas en México?', a: 'Sí, para operadores con permiso vigente de SEGOB bajo la Ley Federal de Juegos y Sorteos. Hay iniciativas para restringir la publicidad en TV familiar, por eso diseñamos campañas que viven en digital y redes.' },
        { q: '¿Qué diferencia a una campaña de betting en México?', a: 'El lenguaje: contenido con talento y creadores mexicanos, hablado en mexicano y no en "español neutro", montado sobre Liga MX, NFL y box — donde la audiencia realmente conversa.' },
        { q: '¿Trabajan con operadores que están entrando a México?', a: 'Sí. Ayudamos a construir marca desde cero o a aterrizar una marca regional al mercado mexicano, con estrategia, contenido y producción local.' },
      ],
      en: [
        { q: 'Is betting advertising allowed in Mexico?', a: 'Yes, for operators holding a valid SEGOB permit under the Federal Gaming and Raffles Law. Bills aim to restrict ads on family TV, which is why we build campaigns that live in digital and social.' },
        { q: 'What makes a betting campaign different in Mexico?', a: 'The language: content with Mexican talent and creators, spoken in Mexican — not "neutral" — Spanish, built on Liga MX, NFL and boxing, where the audience actually talks.' },
        { q: 'Do you work with operators entering Mexico?', a: 'Yes. We build brands from scratch or localize a regional brand for the Mexican market, with strategy, content and local production.' },
      ],
    },
    caseSlugs: ['wplay-power', 'yajuego-diversion-que-paga'],
  },
  {
    slug: 'peru',
    country: { es: 'Perú', en: 'Peru' },
    countryCode: 'PE',
    displayTitle: {
      es: ['publicidad para casas de apuestas en', 'perú.'],
      en: ['advertising for betting operators in', 'peru.'],
    },
    summary: {
      es: 'Contenido y publicidad para operadores de apuestas deportivas y casino online en Perú, un mercado regulado que premia a las marcas que saben conversar.',
      en: 'Content and advertising for sports betting and online casino operators in Peru, a regulated market that rewards brands that know how to hold a conversation.',
    },
    audience: {
      es: 'La Liga 1 y el clásico Alianza Lima–Universitario mueven la pasión; la Selección une al país. Con decenas de operadores autorizados desde 2024, la audiencia ya conoce los bonos: lo que recuerda es la historia.',
      en: 'Liga 1 and the Alianza Lima–Universitario derby stir the passion; the national team unites the country. With dozens of licensed operators since 2024, the audience already knows the bonuses: what they remember is the story.',
    },
    regulation: {
      es: 'La Ley 31557, modificada por la Ley 31806, regula los juegos y apuestas deportivas a distancia, con el MINCETUR como autoridad que autoriza y fiscaliza. El mercado regulado arrancó en febrero de 2024 y solo se puede publicitar a plataformas autorizadas.',
      en: 'Law 31557, amended by Law 31806, regulates remote gaming and sports betting, with MINCETUR as the licensing and oversight authority. The regulated market launched in February 2024 and only licensed platforms may be advertised.',
    },
    approach: {
      es: [
        'Narrativa de temporada alrededor de la Liga 1 y la Selección.',
        'Contenido de producto y retención para diferenciarse en un mercado con muchos operadores autorizados.',
        'Piezas que cumplen las reglas del mercado regulado desde el guion.',
      ],
      en: [
        'Season-long storytelling around Liga 1 and the national team.',
        'Product and retention content to stand out in a market with many licensed operators.',
        'Pieces that comply with the regulated market\'s rules from the script onward.',
      ],
    },
    faqs: {
      es: [
        { q: '¿La publicidad de apuestas es legal en Perú?', a: 'Sí, desde febrero de 2024 bajo la Ley 31557 (modificada por la 31806), solo para plataformas autorizadas por MINCETUR. Nuestras campañas cumplen las reglas desde el guion.' },
        { q: '¿Cómo destacar entre tantos operadores autorizados en Perú?', a: 'Con historia, no con bonos: narrativa de temporada alrededor de la Liga 1 y la Selección, y contenido de producto y retención que el usuario recuerda.' },
      ],
      en: [
        { q: 'Is betting advertising legal in Peru?', a: 'Yes, since February 2024 under Law 31557 (amended by 31806), only for platforms licensed by MINCETUR. Our campaigns comply from the script onward.' },
        { q: 'How do you stand out among so many licensed operators in Peru?', a: 'With story, not bonuses: season-long narrative around Liga 1 and the national team, plus product and retention content users actually remember.' },
      ],
    },
    caseSlugs: ['yajuego-diversion-que-paga', 'luka-app'],
  },
  {
    slug: 'argentina',
    country: { es: 'Argentina', en: 'Argentina' },
    countryCode: 'AR',
    displayTitle: {
      es: ['publicidad para casas de apuestas en', 'argentina.'],
      en: ['advertising for betting operators in', 'argentina.'],
    },
    summary: {
      es: 'Contenido y publicidad para operadores de apuestas e iGaming en Argentina: campañas para una de las audiencias más futboleras y exigentes del continente.',
      en: 'Content and advertising for betting and iGaming operators in Argentina: campaigns for one of the most football-obsessed and demanding audiences on the continent.',
    },
    audience: {
      es: 'El Superclásico, la Liga Profesional y la Selección campeona del mundo convierten cada fin de semana en conversación. La audiencia detecta al instante lo impostado: el humor y la autenticidad pesan más que el presupuesto.',
      en: 'The Superclásico, the Liga Profesional and the world-champion national team turn every weekend into a conversation. The audience spots anything fake instantly: humor and authenticity weigh more than budget.',
    },
    regulation: {
      es: 'El juego online se regula provincia por provincia, con licencias propias en jurisdicciones como Ciudad y Provincia de Buenos Aires, Córdoba o Santa Fe. A nivel nacional, la publicidad de apuestas online debe incluir advertencias obligatorias, y hay proyectos en el Congreso y en varias legislaturas para restringirla aún más.',
      en: 'Online gaming is regulated province by province, with separate licenses in jurisdictions like Buenos Aires City and Province, Córdoba or Santa Fe. Nationally, online betting ads must carry mandatory warnings, and bills in Congress and several legislatures aim to restrict them further.',
    },
    approach: {
      es: [
        'Campañas adaptadas a cada jurisdicción donde el operador tiene licencia.',
        'Contenido de entretenimiento y humor por encima de la promo directa.',
        'Advertencias y mensajes de juego responsable integrados en la creatividad, no pegados al final.',
      ],
      en: [
        'Campaigns tailored to each jurisdiction where the operator holds a license.',
        'Entertainment and humor over direct promo.',
        'Warnings and responsible gaming messages built into the creative, not tacked onto the end.',
      ],
    },
    faqs: {
      es: [
        { q: '¿Cómo funciona la publicidad de apuestas en Argentina?', a: 'El juego online se regula provincia por provincia, con licencias separadas (CABA, PBA, Córdoba, Santa Fe). Adaptamos cada campaña a las jurisdicciones donde el operador tiene licencia, con las advertencias obligatorias integradas en la creatividad.' },
        { q: '¿Qué tono funciona con la audiencia argentina?', a: 'Humor y autenticidad por encima del presupuesto: es una audiencia que detecta lo impostado al instante. Entretenimiento primero, promo después.' },
      ],
      en: [
        { q: 'How does betting advertising work in Argentina?', a: 'Online gaming is regulated province by province, with separate licenses (Buenos Aires City and Province, Córdoba, Santa Fe). We tailor every campaign to the jurisdictions where the operator holds a license, with mandatory warnings built into the creative.' },
        { q: 'What tone works with the Argentine audience?', a: 'Humor and authenticity over budget: this audience spots anything fake instantly. Entertainment first, promo second.' },
      ],
    },
    caseSlugs: ['wplay-power', 'yajuego-diversion-que-paga'],
  },
  {
    slug: 'ecuador',
    country: { es: 'Ecuador', en: 'Ecuador' },
    countryCode: 'EC',
    displayTitle: {
      es: ['publicidad para casas de apuestas en', 'ecuador.'],
      en: ['advertising for betting operators in', 'ecuador.'],
    },
    summary: {
      es: 'Contenido y publicidad para operadores de pronósticos deportivos y juego en línea en Ecuador, un mercado que se está ordenando y donde la marca hace la diferencia.',
      en: 'Content and advertising for sports prediction and online gaming operators in Ecuador, a market getting organized — where brand makes the difference.',
    },
    audience: {
      es: 'La LigaPro, el Clásico del Astillero entre Barcelona SC y Emelec y la Selección concentran la conversación. Es una audiencia joven, móvil y muy de redes.',
      en: 'LigaPro, the Clásico del Astillero between Barcelona SC and Emelec, and the national team concentrate the conversation. It\'s a young, mobile-first, very social audience.',
    },
    regulation: {
      es: 'El reglamento de la Ley del Deporte establece una licencia del ente rector del deporte como título habilitante para ofrecer pronósticos deportivos y juego en línea, y el país ya grava la actividad de las plataformas. Es un marco reciente que sigue ajustándose, así que la comunicación debe hacerse solo para operadores con licencia.',
      en: 'The Sports Law regulations establish a license from the national sports authority as the enabling title to offer sports predictions and online gaming, and the country already taxes platform activity. It\'s a recent framework still being fine-tuned, so communication should only be for licensed operators.',
    },
    approach: {
      es: [
        'Construcción de marca desde cero para operadores que llegan a un mercado en formalización.',
        'Contenido para redes y móvil antes que medios tradicionales.',
        'Mensajes de juego responsable y foco en operadores licenciados.',
      ],
      en: [
        'Brand-building from scratch for operators entering a formalizing market.',
        'Social and mobile content before traditional media.',
        'Responsible gaming messages and a focus on licensed operators.',
      ],
    },
    faqs: {
      es: [
        { q: '¿Cómo está regulada la publicidad de apuestas en Ecuador?', a: 'El reglamento de la Ley del Deporte exige licencia del ente rector para ofrecer pronósticos deportivos en línea, y la actividad ya está gravada. Es un marco reciente, por eso comunicamos solo para operadores licenciados.' },
        { q: '¿Qué canales funcionan en Ecuador?', a: 'Redes y móvil antes que medios tradicionales: la audiencia es joven, vive la LigaPro y el Clásico del Astillero en el celular.' },
      ],
      en: [
        { q: 'How is betting advertising regulated in Ecuador?', a: 'The Sports Law regulations require a license from the national sports authority for online sports predictions, and the activity is already taxed. The framework is recent, so we communicate only for licensed operators.' },
        { q: 'Which channels work in Ecuador?', a: 'Social and mobile before traditional media: the audience is young and lives LigaPro and the Clásico del Astillero on their phones.' },
      ],
    },
    caseSlugs: ['wplay-power', 'luka-app'],
  },
  {
    slug: 'el-salvador',
    country: { es: 'El Salvador', en: 'El Salvador' },
    countryCode: 'SV',
    displayTitle: {
      es: ['publicidad para casas de apuestas en', 'el salvador.'],
      en: ['advertising for betting operators in', 'el salvador.'],
    },
    summary: {
      es: 'Contenido y publicidad para operadores de apuestas e iGaming que quieren crecer en El Salvador y Centroamérica.',
      en: 'Content and advertising for betting and iGaming operators looking to grow in El Salvador and Central America.',
    },
    audience: {
      es: 'El fútbol local, con clásicos como Alianza–FAS, la Selección y las grandes ligas internacionales marcan la conversación de una audiencia digital y muy conectada.',
      en: 'Local football, with derbies like Alianza–FAS, the national team and the big international leagues set the conversation for a digital, highly connected audience.',
    },
    regulation: {
      es: 'El marco específico para las apuestas en línea todavía está en discusión, con la Lotería Nacional de Beneficencia como actor central. Mientras se define, recomendamos comunicar con prudencia, con mensajes de juego responsable y revisando cada campaña con asesoría legal local.',
      en: 'The specific framework for online betting is still under discussion, with the National Charity Lottery as a central player. While it takes shape, we recommend communicating cautiously, with responsible gaming messages and local legal review of every campaign.',
    },
    approach: {
      es: [
        'Estrategia de marca regional para Centroamérica, adaptada a cada país.',
        'Contenido digital y de redes con talento local.',
        'Revisión legal local de cada campaña mientras el marco se define.',
      ],
      en: [
        'A regional brand strategy for Central America, adapted to each country.',
        'Digital and social content with local talent.',
        'Local legal review of every campaign while the framework is defined.',
      ],
    },
    faqs: {
      es: [
        { q: '¿Se puede hacer publicidad de apuestas en El Salvador?', a: 'El marco para apuestas online sigue en discusión. Mientras se define, recomendamos comunicar con prudencia, con mensajes de juego responsable y revisión legal local de cada campaña.' },
        { q: '¿Atienden operadores regionales en Centroamérica?', a: 'Sí: estrategia de marca regional adaptada país por país, con contenido digital y talento local.' },
      ],
      en: [
        { q: 'Is betting advertising allowed in El Salvador?', a: 'The online betting framework is still under discussion. While it takes shape, we recommend communicating cautiously, with responsible gaming messages and local legal review of every campaign.' },
        { q: 'Do you serve regional operators across Central America?', a: 'Yes: a regional brand strategy adapted country by country, with digital content and local talent.' },
      ],
    },
    caseSlugs: ['wplay-power', 'yajuego-diversion-que-paga'],
  },
  {
    slug: 'honduras',
    country: { es: 'Honduras', en: 'Honduras' },
    countryCode: 'HN',
    displayTitle: {
      es: ['publicidad para casas de apuestas en', 'honduras.'],
      en: ['advertising for betting operators in', 'honduras.'],
    },
    summary: {
      es: 'Contenido y publicidad para operadores de apuestas e iGaming que quieren crecer en Honduras y Centroamérica.',
      en: 'Content and advertising for betting and iGaming operators looking to grow in Honduras and Central America.',
    },
    audience: {
      es: 'La Liga Nacional y el clásico capitalino entre Olimpia y Motagua, junto a la Selección, concentran la pasión de una audiencia que vive el fútbol en el celular.',
      en: 'The Liga Nacional and the capital derby between Olimpia and Motagua, along with the national team, concentrate the passion of an audience that lives football on their phones.',
    },
    regulation: {
      es: 'Los establecimientos físicos tienen un marco propio, pero las reglas para las apuestas en línea siguen sin definirse y hay proyectos de ley en preparación. Recomendamos comunicar con prudencia, con mensajes de juego responsable y revisando cada campaña con asesoría legal local.',
      en: 'Physical venues have their own framework, but the rules for online betting remain undefined and draft bills are in preparation. We recommend communicating cautiously, with responsible gaming messages and local legal review of every campaign.',
    },
    approach: {
      es: [
        'Estrategia de marca regional para Centroamérica, adaptada a cada país.',
        'Contenido digital y de redes con talento local.',
        'Revisión legal local de cada campaña mientras el marco se define.',
      ],
      en: [
        'A regional brand strategy for Central America, adapted to each country.',
        'Digital and social content with local talent.',
        'Local legal review of every campaign while the framework is defined.',
      ],
    },
    faqs: {
      es: [
        { q: '¿Cómo es la regulación de apuestas online en Honduras?', a: 'Los establecimientos físicos tienen marco propio, pero las reglas para el juego online siguen sin definirse y hay proyectos de ley en preparación. Comunicamos con prudencia y revisión legal local.' },
        { q: '¿Qué mueve a la audiencia hondureña?', a: 'La Liga Nacional, el clásico Olimpia–Motagua y la Selección — una audiencia que vive el fútbol en el celular, ideal para contenido social-first.' },
      ],
      en: [
        { q: 'How is online betting regulated in Honduras?', a: 'Physical venues have their own framework, but online rules remain undefined with draft bills in preparation. We communicate cautiously with local legal review.' },
        { q: 'What moves the Honduran audience?', a: 'The Liga Nacional, the Olimpia–Motagua derby and the national team — an audience that lives football on their phones, ideal for social-first content.' },
      ],
    },
    caseSlugs: ['wplay-power', 'yajuego-diversion-que-paga'],
  },
];

export function findMarket(slug: string): Market | undefined {
  return MARKETS.find((m) => m.slug === slug);
}
