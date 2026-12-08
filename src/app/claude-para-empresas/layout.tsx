import type { Metadata } from 'next';

const TITLE = 'Claude para Empresas — Capacitación empresarial con IA | SmartChatix';
const DESCRIPTION =
  'Implementa Claude en tu equipo: informes profesionales, mejor atención al cliente, herramientas propias (artefactos) y mayor productividad. Programas de 3 o 4 sesiones para tu empresa.';
const URL = 'https://smartchatix.com/claude-para-empresas';
const OG_IMAGE = 'https://smartchatix.com/images/claude-para-empresas/hero/equipo-laptop-claude.webp';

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
    images: [{ url: OG_IMAGE, width: 1774, height: 887, alt: 'Claude para Empresas — capacitación de IA para equipos' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
};

const COURSE_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Course',
  name: 'Claude para Empresas',
  description: DESCRIPTION,
  provider: {
    '@type': 'Organization',
    name: 'SmartChatix',
    sameAs: 'https://smartchatix.com',
  },
  hasCourseInstance: [
    {
      '@type': 'CourseInstance',
      name: 'Programa Estándar (3 sesiones)',
      courseMode: ['Onsite', 'Online'],
      courseWorkload: 'P3D',
      offers: { '@type': 'Offer', price: '600', priceCurrency: 'PEN' },
    },
    {
      '@type': 'CourseInstance',
      name: 'Programa Completo (4 sesiones)',
      courseMode: ['Onsite', 'Online'],
      courseWorkload: 'P4D',
      offers: { '@type': 'Offer', price: '750', priceCurrency: 'PEN' },
    },
  ],
};

export default function ClaudeParaEmpresasLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(COURSE_JSON_LD) }}
      />
      {children}
    </>
  );
}
