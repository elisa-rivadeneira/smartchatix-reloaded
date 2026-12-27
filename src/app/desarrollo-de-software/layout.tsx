import type { Metadata } from 'next';

const TITLE = 'Desarrollo de Software a Medida con IA | SmartChatix';
const DESCRIPTION =
  'Construimos sistemas, apps y automatizaciones a medida para tu empresa, usando IA para avanzar más rápido. Desde Lima, Perú, para toda Hispanoamérica.';
const URL = 'https://smartchatix.com/desarrollo-de-software';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'desarrollo de software a medida',
    'desarrollo de software a medida Lima Perú',
    'software a medida con inteligencia artificial',
    'desarrollo de apps a medida',
    'automatización de procesos empresariales',
    'sistemas de gestión a medida',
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

const SERVICE_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Desarrollo de software a medida',
  name: 'Desarrollo de Software a Medida con IA — SmartChatix',
  description: DESCRIPTION,
  provider: {
    '@type': 'Organization',
    name: 'SmartChatix',
    sameAs: 'https://smartchatix.com',
  },
  areaServed: [
    { '@type': 'City', name: 'Lima' },
    { '@type': 'Country', name: 'Perú' },
  ],
};

export default function DesarrolloDeSoftwareLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICE_JSON_LD) }}
      />
      {children}
    </>
  );
}
