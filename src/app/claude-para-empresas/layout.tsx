import type { Metadata } from 'next';

const TITLE = 'Claude para Empresas — Capacitación empresarial con IA | SmartChatix';
const DESCRIPTION =
  'Implementa Claude en tu equipo: informes profesionales, mejor atención al cliente, herramientas propias (artefactos) y mayor productividad. Programas de 3 o 4 sesiones para tu empresa.';
const URL = 'https://smartchatix.com/claude-para-empresas';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'Claude para empresas',
    'capacitación empresarial de IA',
    'curso de Claude para equipos',
    'inteligencia artificial para empresas',
    'artefactos con Claude',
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

export default function ClaudeParaEmpresasLayout({ children }: { children: React.ReactNode }) {
  return children;
}
