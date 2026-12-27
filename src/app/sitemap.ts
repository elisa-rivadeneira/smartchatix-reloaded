import type { MetadataRoute } from 'next';
import { query } from '@/lib/db';

const BASE_URL = 'https://smartchatix.com';

export const revalidate = 3600;

type StaticRoute = {
  path: string;
  priority: number;
  changeFrequency: NonNullable<MetadataRoute.Sitemap[number]['changeFrequency']>;
};

const STATIC_ROUTES: StaticRoute[] = [
  { path: '/', priority: 1, changeFrequency: 'weekly' },
  { path: '/desarrollo-de-software', priority: 0.9, changeFrequency: 'weekly' },
  { path: '/nosotros', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/claude-para-empresas', priority: 0.9, changeFrequency: 'weekly' },
  { path: '/english-master-coach', priority: 0.9, changeFrequency: 'weekly' },
  { path: '/capacitacion-ia-empresas', priority: 0.4, changeFrequency: 'monthly' },
  { path: '/curso-aprende-ingles-con-claude', priority: 0.8, changeFrequency: 'weekly' },
  { path: '/curso-desarrolla-con-claude', priority: 0.8, changeFrequency: 'weekly' },
  { path: '/certificacion-ia-10x', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/desarrollaconclaude', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/servicios/aulas-virtuales', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/servicios/alertas-seace', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/ansys-cfd', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/programa-bombas', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/simulacion-bombas-centrifugas-cfx', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/verificar', priority: 0.3, changeFrequency: 'yearly' },
  { path: '/libro-de-reclamaciones', priority: 0.3, changeFrequency: 'yearly' },
  { path: '/terminos-condiciones', priority: 0.2, changeFrequency: 'yearly' },
  { path: '/politica-privacidad', priority: 0.2, changeFrequency: 'yearly' },
  { path: '/politica-cambios-reembolsos', priority: 0.2, changeFrequency: 'yearly' },
  { path: '/aviso-legal', priority: 0.2, changeFrequency: 'yearly' },
];

async function getCourseRoutes(): Promise<MetadataRoute.Sitemap> {
  try {
    const courses = await query(`
      SELECT slug, landing_page_type, custom_landing_url, updated_at
      FROM courses
      WHERE publication_status IN ('published', 'coming_soon')
    `) as any[];

    return courses
      .map((course) => {
        const isCustom = course.landing_page_type === 'custom' && course.custom_landing_url;
        const path = isCustom ? course.custom_landing_url : `/cursos/${course.slug}`;
        if (typeof path !== 'string' || !path.startsWith('/')) return null;
        return {
          url: `${BASE_URL}${path}`,
          lastModified: course.updated_at ? new Date(course.updated_at) : undefined,
          changeFrequency: 'weekly' as const,
          priority: 0.8,
        };
      })
      .filter((entry): entry is NonNullable<typeof entry> => entry !== null);
  } catch {
    // Si la base de datos no responde al generar el sitemap, no tumbamos
    // todo el sitemap: devolvemos solo las rutas estáticas.
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${BASE_URL}${route.path}`,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const courseEntries = await getCourseRoutes();

  return [...staticEntries, ...courseEntries];
}
