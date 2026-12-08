import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/dashboard',
          '/admin',
          '/instructor',
          '/login',
          '/register',
          '/perfil',
          '/aula-virtual',
          '/api/',
          '/test-course-edit',
          '/test-sidebar',
          '/activar-cuenta',
          '/pago-yape',
          '/pago-webinar-confirmado',
          '/curso/',
          '/comprar-grabado',
          '/inscripcion-vivo',
          '/verificar/',
        ],
      },
    ],
    sitemap: 'https://smartchatix.com/sitemap.xml',
  };
}
