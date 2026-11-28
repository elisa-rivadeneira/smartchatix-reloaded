import type { Metadata } from 'next';

const TITLE = 'English Master Coach — Solución empresarial de inglés con IA | SmartChatix';
const DESCRIPTION =
  'Implementa English Master Coach en tu organización: un entrenador de inglés con inteligencia artificial que combina conversación por voz, listening y aprendizaje adaptativo para tus colaboradores.';
const URL = 'https://smartchatix.com/english-master-coach';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'inglés para empresas con IA',
    'entrenador de inglés con inteligencia artificial',
    'capacitación de inglés para equipos',
    'coach de inglés con Claude',
    'inglés corporativo',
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

export default function EnglishMasterCoachLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Manrope:wght@500;600;700;800&display=swap"
      />
      {children}
    </>
  );
}
