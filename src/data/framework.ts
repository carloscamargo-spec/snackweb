import type { FrameworkItem } from '../types';

export const FRAMEWORK_ITEMS: FrameworkItem[] = [
  {
    acr: 'SAN',
    name: {
      es: 'Sistema de Apuesta Narrativa',
      en: 'Narrative Betting System',
    },
    desc: {
      es: 'La apuesta no es un evento aislado, es un capítulo dentro de una historia que evoluciona temporada a temporada. Cada decisión del usuario alimenta el arco narrativo.',
      en: 'A bet isn\'t an isolated event — it\'s a chapter in a story that evolves season after season. Every user decision feeds the narrative arc.',
    },
    num: '01 / 03',
  },
  {
    acr: 'MEP',
    name: {
      es: 'Modelo de Entretenimiento Progresivo',
      en: 'Progressive Entertainment Model',
    },
    desc: {
      es: 'Experiencias estructuradas por capítulos y temporadas, con personajes recurrentes y mundos persistentes. La audiencia regresa por la historia, no por el bono.',
      en: 'Experiences structured in chapters and seasons, with recurring characters and persistent worlds. The audience comes back for the story, not the bonus.',
    },
    num: '02 / 03',
  },
  {
    acr: 'AEA',
    name: {
      es: 'Arquitectura de Experiencias Apostables',
      en: 'Bettable Experience Architecture',
    },
    desc: {
      es: 'Cada momento del partido es una micro-decisión emocional diseñada como un beat narrativo. El espectáculo y la apuesta son la misma capa.',
      en: 'Every moment of the match is an emotional micro-decision designed as a narrative beat. The show and the bet are the same layer.',
    },
    num: '03 / 03',
  },
];
