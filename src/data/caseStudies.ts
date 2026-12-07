import type { CaseStudy } from '../types';

// Copy is based on the clients' own YouTube titles and descriptions.
// Video names stay in their original language (they're the real YouTube titles).
// `results` is intentionally empty until the team provides real figures:
// the Results block only renders when it has data, so nothing is invented.
export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'wplay-power',
    client: 'Wplay',
    title: {
      es: 'Wplay: la casa de apuestas con más power',
      en: 'Wplay: the sportsbook with the most power',
    },
    displayTitle: {
      es: ['wplay: la casa de apuestas con', 'más power.'],
      en: ['wplay: the sportsbook with', 'more power.'],
    },
    shortTitle: { es: 'Wplay · POWER', en: 'Wplay · POWER' },
    market: 'Colombia',
    years: '2019 – 2023',
    category: {
      es: 'Casa de apuestas deportivas y casino online',
      en: 'Sports betting and online casino operator',
    },
    summary: {
      es: 'Una plataforma creativa de largo aliento para Wplay, la primera casa de apuestas deportivas online autorizada por Coljuegos en Colombia: el "power" como actitud de marca, del fútbol al casino en vivo.',
      en: 'A long-running creative platform for Wplay, the first online sportsbook licensed by Coljuegos in Colombia: "power" as a brand attitude, from football to live casino.',
    },
    challenge: {
      es: 'Diferenciar a Wplay en una categoría donde todas las casas de apuestas prometen lo mismo — cuotas, bonos y rapidez — y sostener esa diferencia durante varias temporadas.',
      en: 'Differentiate Wplay in a category where every sportsbook promises the same things — odds, bonuses and speed — and sustain that difference across several seasons.',
    },
    idea: {
      es: 'Convertir el "power" en el territorio de marca: una energía de hincha que se reconoce en cada pieza. Con René Higuita como cómplice, el concepto sostuvo campañas de fútbol, el regreso de los hinchas a los estadios y la comunicación del casino en vivo.',
      en: 'Turn "power" into the brand territory: a fan energy you recognize in every piece. With René Higuita as an accomplice, the concept carried football campaigns, the fans\' return to the stadiums and the live casino communication.',
    },
    execution: {
      es: [
        '"Apuéstale a Higuita" (2019): campaña digital 360 protagonizada por René Higuita, finalista a Mejor Campaña Digital 360 en los 7.º Premios #LatamDigital.',
        'Campaña "Regresan los hinchas, regresa el fútbol, regresa #WplayMasPower" con René Higuita, que vuelve "con exceso de power" para los hinchas del fútbol colombiano.',
        'Spots de fútbol "de película" y del casino en vivo bajo el mismo concepto POWER.',
        'Piezas de producto, como recargar en Wplay "tan fácil como el 1, 2, 3 de tu canción favorita".',
      ],
      en: [
        '"Apuéstale a Higuita" ("Bet on Higuita", 2019): a 360 digital campaign starring René Higuita, finalist for Best 360 Digital Campaign at the 7th #LatamDigital Awards.',
        '"The fans are back, football is back, #WplayMasPower is back" campaign with René Higuita, returning "with an excess of power" for Colombian football fans.',
        'Movie-style football spots and live casino spots under the same POWER concept.',
        'Product pieces, like topping up on Wplay being "as easy as the 1, 2, 3 of your favorite song".',
      ],
    },
    results: [],
    videos: [
      { id: '7nA5t5zDr1I', name: 'POWER · campaña Wplay', uploadDate: '2023-09-20', durationSec: 90 },
      { id: 'e29LAtiNDZk', name: 'Regresan los hinchas, regresa el fútbol, regresa #WplayMasPower', uploadDate: '2020-10-16', durationSec: 74 },
      { id: 'rvpzk2FUdow', name: 'Wplay · fútbol de película POWER', uploadDate: '2026-05-03', durationSec: 15 },
      { id: 'BkDf0z8jhRA', name: 'Wplay · el power en vivo del casino online', uploadDate: '2026-05-03', durationSec: 15 },
      { id: 'C7EMU__Rx5w', name: 'Recargar en Wplay es tan fácil como el 1, 2, 3', uploadDate: '2019-07-03', durationSec: 43 },
      { id: 'PuEtmwK2-V4', name: 'Apuéstale a Higuita · 7.º Premios #LatamDigital 2019', uploadDate: '2019-10-10', durationSec: 90 },
    ],
    awards: {
      es: ['Finalista · Mejor Campaña Digital 360 · 7.º Premios #LatamDigital 2019 ("Apuéstale a Higuita")'],
      en: ['Finalist · Best 360 Digital Campaign · 7th #LatamDigital Awards 2019 ("Apuéstale a Higuita")'],
    },
  },
  {
    slug: 'yajuego-diversion-que-paga',
    client: 'YaJuego',
    title: {
      es: 'YaJuego: "Diversión que Paga" con Óscar Córdoba',
      en: 'YaJuego: "Fun that Pays" with Óscar Córdoba',
    },
    displayTitle: {
      es: ['yajuego × óscar córdoba:', 'diversión que paga.'],
      en: ['yajuego × óscar córdoba:', 'fun that pays.'],
    },
    shortTitle: { es: 'YaJuego · Diversión que Paga', en: 'YaJuego · Fun that Pays' },
    market: 'Colombia',
    years: '2026',
    category: {
      es: 'App de apuestas deportivas y casino',
      en: 'Sports betting and casino app',
    },
    summary: {
      es: 'Una campaña para que una app de apuestas se sienta parte del parche y no una transacción: Óscar Córdoba, sin guion de celebridad, en los momentos donde la diversión pasa de verdad.',
      en: 'A campaign to make a betting app feel like part of the crew, not a transaction: Óscar Córdoba, with no celebrity script, in the moments where fun actually happens.',
    },
    challenge: {
      es: 'En apuestas, la mayoría de las marcas gritan para ser escuchadas. YaJuego necesitaba conversar: que la app se sintiera cercana y fácil de usar, no solo una pantalla de cuotas.',
      en: 'In betting, most brands shout to be heard. YaJuego needed to have a conversation: make the app feel close and easy to use, not just a screen full of odds.',
    },
    idea: {
      es: '"Diversión que Paga": Óscar Córdoba no como cara que lee un guion, sino como guía. Lo vemos en su salsa — haciendo "21" en el jardín, analizando un partido desde el camerino o registrándose en la app mientras lo maquillan para salir al aire.',
      en: '"Fun that Pays": Óscar Córdoba not as a face reading a script, but as a guide. We see him in his element — playing "21" in the backyard, breaking down a match from the locker room, or signing up on the app while in makeup before going on air.',
    },
    execution: {
      es: [
        'Más que una cara, un guía: Óscar comparte su conocimiento, del "ataque frontal" a cómo manejar un "contraataque" en la vida y en la cancha.',
        'La cotidianidad como escenario: rodaje en barberías, talleres mecánicos y salas de casa, donde la diversión ocurre mientras esperas un corte o pides una pizza con amigos.',
        'Tecnología al servicio del usuario: si Óscar libera un bono o recarga con Nequi en segundos mientras se prepara para un show, cualquiera puede.',
        'Pieza mundialista para quienes tienen mala suerte en el amor: "de buenas en el juego".',
      ],
      en: [
        'More than a face, a guide: Óscar shares his knowledge, from the "frontal attack" to handling a "counterattack" in life and on the pitch.',
        'Everyday life as the set: shot in barbershops, mechanic shops and living rooms, where fun happens while you wait for a haircut or order pizza with friends.',
        'Technology at the user\'s service: if Óscar can unlock a bonus or top up with Nequi in seconds while getting ready for a show, anyone can.',
        'A World Cup piece for the unlucky in love: "lucky in the game".',
      ],
    },
    results: [],
    videos: [
      { id: 'Lz6byCiGmy8', name: '"Diversión que Paga": cómo construimos la apuesta de YaJuego con Óscar Córdoba', uploadDate: '2026-05-03', durationSec: 30 },
      { id: 'ndkx66UTqpo', name: 'Detrás de "Diversión que Paga" con Óscar Córdoba', uploadDate: '2026-05-03', durationSec: 30 },
      { id: 'mp7kDA2-oPI', name: 'YaJuego · Diversión que Paga', uploadDate: '2026-05-03', durationSec: 30 },
      { id: '3uG8IXXAqwE', name: 'YaJuego · de buenas en el juego, de malas en el amor', uploadDate: '2026-05-03', durationSec: 21 },
    ],
  },
  {
    slug: 'luka-app',
    client: 'LUKA',
    title: {
      es: 'LUKA: plataforma de IA para retención y fidelización en juegos de suerte y azar',
      en: 'LUKA: AI platform for retention and loyalty in games of chance',
    },
    displayTitle: {
      es: ['luka: retención con', 'inteligencia artificial.'],
      en: ['luka: retention powered by', 'artificial intelligence.'],
    },
    shortTitle: { es: 'LUKA · IA para retención', en: 'LUKA · AI for retention' },
    market: 'LATAM',
    years: '2026',
    category: {
      es: 'Producto propio · Inteligencia artificial',
      en: 'In-house product · Artificial intelligence',
    },
    summary: {
      es: 'LUKA es una plataforma de inteligencia artificial diseñada por Snack & Soda para generar retención y fidelización en productos de suerte y azar, con puntos y experiencias de juego entretenido.',
      en: 'LUKA is an artificial intelligence platform designed by Snack & Soda to drive retention and loyalty in games-of-chance products, with points and entertaining play experiences.',
    },
    challenge: {
      es: 'En la categoría, los usuarios rotan entre operadores porque las cuotas y los bonos se volvieron commodity. Retener exige darles una razón para volver que no sea solo el próximo bono.',
      en: 'In this category, users churn between operators because odds and bonuses became a commodity. Retention means giving them a reason to come back that isn\'t just the next bonus.',
    },
    idea: {
      es: 'Una capa de entretenimiento sobre el producto: puntos y experiencias de juego que convierten la relación con el operador en algo que el usuario disfruta, no en una transacción.',
      en: 'An entertainment layer on top of the product: points and play experiences that turn the relationship with the operator into something users enjoy, not a transaction.',
    },
    execution: {
      es: [
        'Plataforma de inteligencia artificial pensada para productos de suerte y azar.',
        'Sistema de puntos y experiencias de juego entretenido orientado a retención y fidelización.',
      ],
      en: [
        'An artificial intelligence platform built for games-of-chance products.',
        'A points system and entertaining play experiences geared toward retention and loyalty.',
      ],
    },
    results: [],
    videos: [
      { id: 'ftPri1Q1a7Q', name: 'LUKA App', uploadDate: '2026-05-03', durationSec: 106 },
    ],
  },
];

export function findCaseStudy(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((c) => c.slug === slug);
}
