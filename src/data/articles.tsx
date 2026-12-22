import type { L } from '../i18n';

export interface Article {
  slug: string;
  /** ISO date, used in the page and in BlogPosting JSON-LD. */
  published: string;
  title: L;
  displayTitle: L<[string, string]>;
  dek: L;
  description: L;
  readMin: number;
  body: L<JSX.Element>;
  sources: { label: L; href: string }[];
}

const MET = 'https://www.metmuseum.org/exhibitions/listings/2014/assyria-to-iberia/blog/posts/twenty-squares';
const PATOLLI = 'https://en.wikipedia.org/wiki/Patolli';
const SIGMA = 'https://sigma.world/news/bonus-fatigue-igaming-vip-retention/';
const SCHULL = 'https://press.princeton.edu/node/64819';

const Ext = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} target="_blank" rel="noopener">{children}</a>
);

export const ARTICLES: Article[] = [
  {
    slug: 'entretenimiento-industria-debe-volver-a-nacer',
    published: '2026-12-21',
    title: {
      es: 'El entretenimiento: industria que debe volver a nacer',
      en: 'Entertainment: an industry that needs to be reborn',
    },
    displayTitle: {
      es: ['el entretenimiento: industria que debe', 'volver a nacer.'],
      en: ['entertainment: an industry that needs to be', 'reborn.'],
    },
    dek: {
      es: 'Durante casi cinco mil años, apostar fue una excusa para estar juntos. Después llegó un Excel y lo echó a perder.',
      en: 'For nearly five thousand years, betting was an excuse to be together. Then a spreadsheet came along and ruined it.',
    },
    description: {
      es: 'La industria de las apuestas redujo el juego a bonos y métricas. Por qué su salida está en volver al entretenimiento y a la persona.',
      en: 'The betting industry reduced play to bonuses and metrics. Why the way out is a return to entertainment, and to the person playing.',
    },
    readMin: 4,
    body: {
      es: (
        <>
          <p>Hacia el año 705 antes de Cristo, un guardia se moría de aburrimiento en el palacio del rey Sargón II, en lo que hoy es Irak. En la base de una escultura de piedra <Ext href={MET}>rayó unas casillas torcidas y se puso a jugar</Ext>. Era el mismo juego que los reyes tenían en tableros de lujo. Nadie le ofreció un bono de bienvenida.</p>
          <p>Dos mil años después, al otro lado del océano, los aztecas jugaban patolli. Extendían el tablero sobre un petate, lanzaban frijoles como dados y <Ext href={PATOLLI}>apostaban mantas, oro y a veces la propia libertad</Ext>. Antes de empezar invocaban al dios del juego, que tenía su parte reservada en la partida.</p>
          <p>Ese mundo también arruinaba gente, y conviene no idealizarlo. Pero el azar llegaba acompañado: de un rival, de un público, de un dios, de una historia. La apuesta era la sal del plato.</p>
          <p>¿En qué momento la industria decidió servir solo la sal?</p>

          <h2>todas las casas, <em>la misma casa.</em></h2>
          <p>Haga la prueba. Abra cinco aplicaciones de apuestas y tape el logo. Los mismos partidos, cuotas parecidas, los mismos juegos de los mismos proveedores, el mismo bono con otro color. Cuesta saber en cuál se está.</p>
          <p>Cuando todo se parece, lo único que queda por mover es el precio. Una casa sube el bono, la de al lado lo sube más, y el jugador aprende la lección: irse siempre paga. Teona Batsilashvili, de Highrollers Club, lo resumió así: <Ext href={SIGMA}>«Un bono no construye lealtad a una marca. Construye lealtad al tamaño del bono»</Ext>.</p>
          <p>El sector suele quejarse de que el jugador es infiel. Pero esa costumbre la creó la propia industria, promoción por promoción, y es ella la que puede cambiarla.</p>

          <h2>personas contadas <em>como ganado.</em></h2>
          <p>Al que juega por primera vez el sector lo llama FTD. Tres letras heladas para decir «una persona que puso su plata». Se adquiere, se activa, se retiene, se reactiva. Al ganado, por lo menos, le ponen nombre.</p>
          <p>Y sale caro. En los mercados maduros, traer a uno nuevo puede costar <Ext href={SIGMA}>entre 250 y 650 dólares</Ext>. Un estudio de Optimove de 2023 halló que el 86% de los jugadores en línea se había dado de baja de los mensajes de las casas, por excesivos o irrelevantes. Casi nueve de cada diez cerraron la puerta.</p>
          <p>La industria paga una fortuna por conocer gente que no quiere volver a saber de ella. Con eso sobre la mesa, la única pregunta honesta en la reunión del lunes de cualquier operador es: «¿qué mierd*+^~ estamos haciendo?».</p>

          <h2>el <em>espejo.</em></h2>
          <p>Detrás de esa pregunta vienen otras, y cada operador tendría que poder responderlas:</p>
          <ul>
            <li>Si mañana desaparecen el bono y la pauta, ¿qué queda que alguien quiera ver?</li>
            <li>¿Se sabe por qué juega la gente, o solo a qué hora?</li>
            <li>¿El jugador se va a dormir contento, o se va cuando se le acaba la plata?</li>
          </ul>
          <p>La tercera es la que duele. La antropóloga Natasha Dow Schüll investigó quince años en Las Vegas y describió <Ext href={SCHULL}>un trance en el que los más atrapados ya no juegan para ganar, sino para seguir jugando</Ext>. El entretenimiento tiene final: se encienden las luces, la gente aplaude y vuelve otro día porque le dio la gana. Si el negocio necesita que alguien pierda la noción del tiempo, eso es una trampa con luces de colores.</p>

          <h2>volver las manos <em>al entretenimiento.</em></h2>
          <p>Volver a nacer empieza por mirar a la persona. Un domingo de Superclásico en Buenos Aires no se parece a uno de América y Chivas, ni a un Millonarios y Santa Fe bajo la lluvia bogotana. Cambian la comida, la cábala y la forma de perder. En la hoja de cálculo todo eso es una columna que dice LATAM.</p>
          <p>Hace falta sentar a un antropólogo y a un guionista al lado del que hace las cuentas. Hace falta contar historias que duren una temporada, con personajes que la gente extrañe. Y hace falta que el límite, la pausa y la puerta de salida sean parte de la función desde el primer día.</p>
          <p>Es más lento que subir un bono. También es lo único que la casa de al lado no puede copiar el martes.</p>
          <p>Aquel guardia no tenía premio, ni pantalla, ni promoción. Tenía una noche larga y ganas de jugar. Asiria desapareció y sus casillas siguen ahí, rayadas en la piedra.</p>
          <p>¿Qué va a quedar de esta industria?</p>
        </>
      ),
      en: (
        <>
          <p>Around 705 B.C., a guard was dying of boredom in the palace of King Sargon II, in what is now Iraq. On the base of a stone sculpture <Ext href={MET}>he scratched a few crooked squares and started to play</Ext>. It was the same game kings kept on luxury boards. Nobody offered him a welcome bonus.</p>
          <p>Two thousand years later, across the ocean, the Aztecs played patolli. They unrolled the board on a reed mat, threw beans for dice and <Ext href={PATOLLI}>wagered blankets, gold and sometimes their own freedom</Ext>. Before the first throw they called on the god of games, who had his own share set aside in the match.</p>
          <p>That world ruined people too, and there is no point in romanticizing it. But chance always arrived with company: a rival, a crowd, a god, a story. The bet was the salt on the plate.</p>
          <p>When did the industry decide to serve only the salt?</p>

          <h2>every house, <em>the same house.</em></h2>
          <p>Try it. Open five betting apps and cover the logo. The same matches, similar odds, the same games from the same suppliers, the same bonus in a different color. It is hard to tell which one you are in.</p>
          <p>When everything looks alike, price is the only thing left to move. One house raises its bonus, the one next door raises it again, and the player learns the lesson: leaving always pays. Teona Batsilashvili, of Highrollers Club, put it this way: <Ext href={SIGMA}>“A bonus doesn’t build loyalty to a brand. It builds loyalty to the size of the bonus.”</Ext></p>
          <p>The sector likes to complain that players are unfaithful. But the industry itself created that habit, promotion by promotion, and the industry is the one that can change it.</p>

          <h2>people counted <em>like cattle.</em></h2>
          <p>The trade calls someone who plays for the first time an FTD. Three frozen letters that mean “a person who put their money down.” They are acquired, activated, retained, reactivated. Cattle, at least, get names.</p>
          <p>And it is expensive. In mature markets, bringing in a new one can cost <Ext href={SIGMA}>between $250 and $650</Ext>. A 2023 Optimove study found that 86% of online players had unsubscribed from operators’ messages because they were excessive or irrelevant. Nearly nine out of ten closed the door.</p>
          <p>The industry pays a fortune to meet people who never want to hear from it again. With that on the table, the only honest question at any operator’s Monday meeting is: “what the f*+^~ are we doing?”</p>

          <h2>the <em>mirror.</em></h2>
          <p>Behind that question come others, and every operator should be able to answer them:</p>
          <ul>
            <li>If bonuses and ads disappeared tomorrow, what would be left that anyone wants to watch?</li>
            <li>Does anyone know why people play, or only at what time?</li>
            <li>Does the player go to bed happy, or leave when the money runs out?</li>
          </ul>
          <p>The third one hurts. The anthropologist Natasha Dow Schüll spent fifteen years researching in Las Vegas and described <Ext href={SCHULL}>a trance in which the most trapped players no longer play to win, but to keep playing</Ext>. Entertainment has an ending: the lights come up, people applaud, and they come back another day because they feel like it. If the business needs someone to lose track of time, that is a trap with colored lights.</p>

          <h2>back to <em>entertainment.</em></h2>
          <p>Being reborn starts with looking at the person. A Superclásico Sunday in Buenos Aires is nothing like América against Chivas, or Millonarios against Santa Fe in the Bogotá rain. The food changes, the superstitions change, and so does the way of losing. On the spreadsheet, all of it is one column labeled LATAM.</p>
          <p>It takes an anthropologist and a screenwriter sitting next to the person who runs the numbers. It takes stories that last a season, with characters people miss. And it takes limits, pauses and a visible way out that are part of the show from day one.</p>
          <p>It is slower than raising a bonus. It is also the one thing the house next door cannot copy by Tuesday.</p>
          <p>That guard had no prize, no screen, no promotion. He had a long night and an urge to play. Assyria is gone, and his squares are still there, scratched into the stone.</p>
          <p>What will be left of this industry?</p>
        </>
      ),
    },
    sources: [
      { label: { es: 'The Metropolitan Museum of Art: el juego de las veinte casillas', en: 'The Metropolitan Museum of Art: the game of twenty squares' }, href: MET },
      { label: { es: 'Wikipedia: Patolli', en: 'Wikipedia: Patolli' }, href: PATOLLI },
      { label: { es: 'SiGMA: fatiga del bono y costo de adquisición', en: 'SiGMA: bonus fatigue and acquisition cost' }, href: SIGMA },
      { label: { es: 'Princeton University Press: Addiction by Design, Natasha Dow Schüll', en: 'Princeton University Press: Addiction by Design, Natasha Dow Schüll' }, href: SCHULL },
    ],
  },
];

export const findArticle = (slug: string): Article | undefined => ARTICLES.find((a) => a.slug === slug);

/** Formatted from the ISO parts so the server and every browser print the same day. */
export function formatDate(iso: string, lang: 'es' | 'en'): string {
  const [y, m, d] = iso.split('-').map(Number);
  const es = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const en = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  return lang === 'es' ? `${d} de ${es[m - 1]} de ${y}` : `${en[m - 1]} ${d}, ${y}`;
}
