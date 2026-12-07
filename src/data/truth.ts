import type { TruthCard } from '../types';

export const TRUTH_DATA: TruthCard[] = [
  {
    idx: { es: 'DATA 01 / GEN Z', en: 'DATA 01 / GEN Z' },
    stat: '73',
    unit: '%',
    desc: {
      es: 'de la Gen Z prefiere contenido entretenido más que publicidad tradicional.',
      en: 'of Gen Z prefers entertaining content over traditional advertising.',
    },
    src: { es: 'Deloitte · Digital Media Trends 2025', en: 'Deloitte · Digital Media Trends 2025' },
  },
  {
    idx: { es: 'DATA 02 / APPS', en: 'DATA 02 / APPS' },
    stat: '3-4',
    unit: '',
    desc: {
      es: 'apps en promedio por apostador activo en LATAM. Cero lealtad.',
      en: 'apps on average per active bettor in LATAM. Zero loyalty.',
    },
    src: { es: 'Reporte de mercado', en: 'Market report' },
  },
  {
    idx: { es: 'DATA 03 / ATENCIÓN', en: 'DATA 03 / ATTENTION' },
    stat: '3h+',
    unit: '',
    desc: {
      es: 'es lo que un usuario promedio pasa al día en redes sociales.',
      en: 'is what the average user spends on social media every day.',
    },
    src: { es: 'DataReportal · We Are Social 2025', en: 'DataReportal · We Are Social 2025' },
  },
];
