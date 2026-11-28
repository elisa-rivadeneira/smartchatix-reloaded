-- Curso "Aprende inglés con Claude" — programa B2B de inglés diario para equipos
-- (hoteles, restaurantes, pymes, atención al cliente en inglés).
-- INSERT normal sobre la tabla courses existente, sin alterar estructura.
-- Ejecutar también en producción antes de publicar la landing page.
--
-- Nota: es un curso "de oficina" sin fecha de inicio ni precio fijo —
-- has_live_mode / has_recorded_mode quedan en 0 y todos los campos de precio
-- en NULL a propósito. La landing es personalizada (landing_page_type = 'custom')
-- y el precio se cotiza por fuera del flujo normal de inscripción/checkout.
INSERT INTO courses (
  slug, category, title, description, thumbnail,
  price_vivo, price_vivo_old, price_vivo_usd, price_vivo_usd_old,
  price_grabado, price_grabado_old, price_grabado_usd, price_grabado_usd_old,
  has_live_mode, has_recorded_mode,
  live_start_date, live_schedule,
  duration,
  instructor_id, is_active, publication_status,
  is_certification_enabled,
  landing_page_type, custom_landing_url,
  whatsapp_message
) VALUES (
  'aprende-ingles-con-claude',
  'Empresas',
  'Aprende inglés con Claude',
  'Programa de inglés diario para equipos de empresas (hoteles, restaurantes, pymes y atención al cliente), con un coach de IA por voz y seguimiento para el dueño del negocio.',
  NULL,
  NULL, NULL, NULL, NULL,
  NULL, NULL, NULL, NULL,
  0, 0,
  NULL, NULL,
  'Piloto de 30 días',
  NULL, 1, 'published',
  0,
  'custom', '/curso-aprende-ingles-con-claude',
  'Hola, quiero una cotización del curso de inglés para mi equipo'
);
