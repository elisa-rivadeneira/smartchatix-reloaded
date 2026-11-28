import type { Metadata } from 'next';

const TITLE = 'Aprende inglés con Claude — Programa para empresas | SmartChatix';
const DESCRIPTION =
  'Inglés diario para tu equipo con un coach de IA por voz, y seguimiento para la empresa. Para hoteles, restaurantes, pymes y equipos con atención al cliente en inglés.';
const URL = 'https://smartchatix.com/curso-aprende-ingles-con-claude';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'inglés para empresas',
    'inglés para hoteles',
    'inglés para restaurantes',
    'capacitación de inglés para equipos',
    'coach de inglés con IA',
  ],
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    siteName: 'SmartChatix',
    locale: 'es_PE',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function CursoAprendeInglesConClaudeLayout({ children }: { children: React.ReactNode }) {
  return children;
}
