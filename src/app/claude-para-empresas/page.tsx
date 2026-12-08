'use client';

import React from 'react';
import Image from 'next/image';
import { motion, useReducedMotion, type Variants } from 'framer-motion';
import {
  ArrowRight,
  FileText,
  MessageCircle,
  Check,
  Star,
  Zap,
  Layers,
  BarChart3,
  Menu,
  X,
  Quote,
  ChevronDown,
} from 'lucide-react';
import styles from './claude-para-empresas.module.css';

// ============================================================
// Claude para Empresas — landing de curso empresarial (B2B).
// Estructura y animaciones siguen la referencia y el brief del
// cliente: hero oscuro, dos programas (3 y 4 sesiones), franjas
// de resultados/metodología/para-quién-es, CTA final a WhatsApp.
// Paleta propia (negro + naranja), distinta de otras landings
// del sitio. Sin precios ni cifras inventadas.
// ============================================================

const WHATSAPP_NUMBER = '51967717179';
const waHref = (msg: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
const WA_GENERIC = waHref('Hola, quiero una propuesta personalizada de Claude para Empresas');
const WA_ESTANDAR = waHref('Hola, quiero una propuesta del Programa Estándar (3 sesiones) de Claude para Empresas');
const WA_COMPLETO = waHref('Hola, quiero una propuesta del Programa Completo (4 sesiones) de Claude para Empresas');

const NAV_LINKS = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Programas', href: '#programas' },
  { label: 'Resultados', href: '#resultados' },
  { label: 'Metodología', href: '#metodologia' },
  { label: 'Para quién es', href: '#para-quien-es' },
  { label: 'Preguntas', href: '#preguntas' },
  { label: 'Instructora', href: '#instructora' },
];

const HERO_FEATURES = ['Informes profesionales', 'Atención al cliente y ventas', 'Herramientas propias (artefactos)', 'Mayor productividad'];

const PROGRAMA_ESTANDAR = {
  title: 'Programa Estándar',
  sesiones: '3 Sesiones',
  price: 'S/ 600',
  desc: 'Implementa Claude en tu equipo y logra resultados rápidos.',
  items: [
    'Uso estratégico de Claude en el trabajo diario',
    'Creación de contenidos y documentos profesionales',
    'Automatización de tareas y mayor productividad',
  ],
};

const PROGRAMA_COMPLETO = {
  title: 'Programa Completo',
  sesiones: '4 Sesiones',
  price: 'S/ 750',
  desc: 'Profundiza, integra y crea soluciones propias con Claude.',
  note: 'Todo lo del programa estándar, y además:',
  items: [
    'Creación de herramientas y asistentes personalizados (artefactos)',
    'Integración con procesos de tu empresa',
    'Proyecto aplicado a un caso real de tu equipo',
  ],
};

const INSTRUCTOR = {
  name: 'Elisa Rivadeneira',
  role: 'Especialista en Tecnología, Inteligencia Artificial y Automatización de Procesos',
  bio: [
    'Soy desarrolladora de software y profesional tecnológica apasionada por transformar la manera en que las personas y las empresas trabajan mediante la inteligencia artificial.',
    'A lo largo de mi trayectoria he trabajado en desarrollo de software, soluciones empresariales, integración de sistemas y automatización de procesos. Esta experiencia me permite abordar la inteligencia artificial desde una perspectiva práctica: no solo como una herramienta para generar textos, sino como una tecnología capaz de resolver problemas reales dentro de una organización.',
    'Trabajo con herramientas de IA generativa como Claude, ChatGPT y Gemini, explorando sus posibilidades para optimizar tareas, crear asistentes inteligentes, desarrollar herramientas personalizadas y mejorar los procesos de trabajo.',
    'En mis capacitaciones trabajo con ejemplos reales, ejercicios prácticos y situaciones propias del entorno empresarial, para que cada participante pueda aplicar lo aprendido directamente en sus actividades profesionales.',
  ],
  quote: 'Mi objetivo es que tu equipo termine la capacitación haciendo cosas que antes no sabía que podía hacer con inteligencia artificial.',
};

const RESULTADOS = [
  { Icon: FileText, pre: 'Informes profesionales ', hi: 'sistematizados' },
  { Icon: Zap, pre: 'Respuestas rápidas y de alta calidad', hi: '' },
  { Icon: Layers, pre: 'Herramientas propias ', hi: '(artefactos)' },
  { Icon: BarChart3, pre: 'Más ventas, mejor atención y un equipo ', hi: 'más productivo' },
];

const COMO_FUNCIONA = [
  { num: '01', title: 'Claude trabajando para tu empresa', sub: '(Informes + Proyectos)' },
  { num: '02', title: 'Crea tus propias herramientas', sub: '(Artefactos y asistentes)' },
  { num: '03', title: 'Aplica, automatiza y obtén resultados', sub: '(En tu operación real)' },
];

const PARA_QUIEN_ES = [
  'Equipos de ventas, marketing, atención al cliente y operaciones',
  'Profesionales que quieren ser más productivos con IA',
  'Líderes que buscan resultados reales y medibles',
  'Empresas que quieren implementar IA de forma práctica y segura',
];

const FAQS = [
  {
    q: '¿Qué incluye el precio?',
    a: 'El Programa Estándar (S/ 600) incluye 3 sesiones grupales, presenciales en tu oficina o virtuales si tu empresa está en otra ciudad. El Programa Completo (S/ 750) incluye 4 sesiones y además la creación de herramientas y asistentes personalizados (artefactos) para tu empresa.',
  },
  {
    q: '¿Cómo se realiza el pago?',
    a: 'Se coordina directamente por WhatsApp y el pago se realiza por transferencia bancaria.',
  },
  {
    q: '¿Necesitamos tener experiencia previa con inteligencia artificial?',
    a: 'No. Las sesiones están pensadas para equipos que recién están empezando a usar IA en su trabajo diario.',
  },
  {
    q: '¿Cuántas personas pueden participar por grupo?',
    a: 'Cada grupo es de máximo 10 personas, para que la capacitación siga siendo práctica y personalizada.',
  },
  {
    q: '¿Las sesiones se adaptan a nuestra empresa?',
    a: 'Sí. Antes de empezar ajustamos los ejemplos y ejercicios según tu empresa y las áreas de tu equipo que participan en la capacitación.',
  },
  {
    q: '¿Las sesiones son presenciales o virtuales?',
    a: 'Pueden ser las dos. Si tu empresa lo permite, vamos directamente a tus oficinas. Si está en otra ciudad o departamento, las sesiones se hacen en vivo de forma virtual.',
  },
];

// Animaciones: suaves, rápidas (0.4-0.6s), fade + translateY corto (<=20px), sin rebote.
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};
const fadeOnly: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6, ease: 'easeOut' } },
};
const fadeUpStrong: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } },
};
const badgeScale: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.4, ease: 'easeOut', delay: 0.3 } },
};
const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

function Reveal({ children, className, variants = fadeUp, delay = 0, as: Tag = motion.div }: { children: React.ReactNode; className?: string; variants?: Variants; delay?: number; as?: any }) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  const Cmp = Tag;
  return (
    <Cmp className={className} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-70px' }} variants={variants} transition={{ delay }}>
      {children}
    </Cmp>
  );
}

export default function ClaudeParaEmpresasPage() {
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [openFaq, setOpenFaq] = React.useState<number | null>(0);
  const reduce = useReducedMotion();

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className={styles.page}>
      {/* NAVBAR */}
      <nav className={`${styles.navbar} ${scrolled ? styles.navbarScrolled : ''}`}>
        <a href="#inicio" className={styles.navLogo}>
          <img src="/images/smartchatix-logo.png" alt="SmartChatix" />
        </a>
        <div className={styles.navLinks}>
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} className={styles.navLink}>{l.label}</a>
          ))}
        </div>
        <div className={styles.navActions}>
          <a href={WA_GENERIC} target="_blank" rel="noopener noreferrer" className={styles.navCta}>
            Solicitar propuesta
          </a>
          <button
            type="button"
            className={styles.navBurger}
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((v) => !v)}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        {mobileMenuOpen && (
          <div className={styles.mobileMenu}>
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} className={styles.mobileMenuLink} onClick={() => setMobileMenuOpen(false)}>
                {l.label}
              </a>
            ))}
            <a href={WA_GENERIC} target="_blank" rel="noopener noreferrer" className={styles.mobileMenuCta}>
              Solicitar propuesta
            </a>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section id="inicio" className={styles.hero}>
        <div className={styles.heroGrid}>
          <div>
            <motion.div initial="hidden" animate="visible" variants={reduce ? undefined : fadeUp} className={styles.heroEyebrow}>
              <span className={styles.heroEyebrowLine} aria-hidden="true" />CAPACITACIÓN EMPRESARIAL DE IA
            </motion.div>
            <motion.h1 initial="hidden" animate="visible" variants={reduce ? undefined : fadeUp} transition={{ delay: 0.15 }} className={styles.heroTitle}>
              Claude para Empresas
            </motion.h1>
            <motion.p initial="hidden" animate="visible" variants={reduce ? undefined : fadeUp} transition={{ delay: 0.15 }} className={styles.heroText}>
              Tu equipo vendiendo más, atendiendo mejor y creando sus propias <span className={styles.brandText}>herramientas con IA.</span>
            </motion.p>
            <motion.div initial="hidden" animate="visible" variants={reduce ? undefined : fadeUp} transition={{ delay: 0.3 }}>
              <a href={WA_GENERIC} target="_blank" rel="noopener noreferrer" className={styles.btnPrimary}>
                <FileText size={17} /> Solicitar propuesta personalizada <ArrowRight size={17} />
              </a>
            </motion.div>
            <div className={styles.heroFeatureRow}>
              {HERO_FEATURES.map((f, i) => (
                <React.Fragment key={f}>
                  <span>{f}</span>
                  {i < HERO_FEATURES.length - 1 && <span className={styles.heroFeatureSlash} aria-hidden="true">/</span>}
                </React.Fragment>
              ))}
            </div>
          </div>

          <motion.div initial="hidden" animate="visible" variants={reduce ? undefined : fadeOnly} transition={{ delay: 0.2 }} className={styles.heroImageWrap}>
            <Image
              src="/images/claude-para-empresas/hero/equipo-laptop-claude.webp"
              alt="Equipo de una empresa usando Claude en una laptop"
              width={1774}
              height={887}
              className={styles.heroImage}
              priority
            />
          </motion.div>
        </div>
      </section>

      {/* PROGRAMAS */}
      <section id="programas" className={styles.section}>
        <Reveal className={styles.sectionHeading} variants={fadeUp}>
          <span className={styles.sectionHeadingLine} aria-hidden="true" />
          <h2 className={styles.sectionHeadingText}>ELIGE EL PROGRAMA PARA TU EQUIPO</h2>
        </Reveal>
        <Reveal variants={fadeUp} className={styles.programsModality}>
          Presencial en tu oficina o virtual si estás en otra ciudad · Máximo 10 personas por grupo
        </Reveal>

        <div className={styles.programsGrid}>
          <Reveal variants={fadeUp} className={styles.programCard}>
            <h3 className={styles.programTitle}>{PROGRAMA_ESTANDAR.title} –<br />{PROGRAMA_ESTANDAR.sesiones}</h3>
            <p className={styles.programPrice}>{PROGRAMA_ESTANDAR.price}</p>
            <p className={styles.programDesc}>{PROGRAMA_ESTANDAR.desc}</p>
            <ul className={styles.programList}>
              {PROGRAMA_ESTANDAR.items.map((it) => (
                <li key={it}><Check size={16} /><span>{it}</span></li>
              ))}
            </ul>
            <a href={WA_ESTANDAR} target="_blank" rel="noopener noreferrer" className={styles.btnOutline}>
              Solicitar propuesta personalizada <ArrowRight size={16} />
            </a>
          </Reveal>

          <Reveal variants={fadeUpStrong} delay={0.1} className={`${styles.programCard} ${styles.programCardFeatured}`}>
            <motion.div
              initial={reduce ? undefined : 'hidden'}
              whileInView={reduce ? undefined : 'visible'}
              viewport={{ once: true, margin: '-70px' }}
              variants={badgeScale}
              className={styles.recommendedBadge}
            >
              <Star size={13} fill="currentColor" /> Recomendado
            </motion.div>
            <h3 className={styles.programTitle}>{PROGRAMA_COMPLETO.title} –<br />{PROGRAMA_COMPLETO.sesiones}</h3>
            <p className={styles.programPrice}>{PROGRAMA_COMPLETO.price}</p>
            <p className={styles.programDesc}>{PROGRAMA_COMPLETO.desc}</p>
            <p className={styles.programNote}>{PROGRAMA_COMPLETO.note}</p>
            <ul className={styles.programList}>
              {PROGRAMA_COMPLETO.items.map((it) => (
                <li key={it}><Check size={16} /><span>{it}</span></li>
              ))}
            </ul>
            <a href={WA_COMPLETO} target="_blank" rel="noopener noreferrer" className={styles.btnPrimary}>
              Solicitar propuesta personalizada <ArrowRight size={16} />
            </a>
          </Reveal>
        </div>
        <Reveal variants={fadeUp} className={styles.programsFootnote}>
          Las sesiones se personalizan según tu empresa y las áreas de tu equipo que participan en la capacitación.
        </Reveal>
      </section>

      {/* RESULTADOS */}
      <section id="resultados" className={styles.section}>
        <Reveal className={styles.sectionHeading} variants={fadeUp}>
          <span className={styles.sectionHeadingLine} aria-hidden="true" />
          <h2 className={styles.sectionHeadingText}>RESULTADOS REALES PARA TU EMPRESA</h2>
        </Reveal>

        <motion.div
          className={styles.resultadosGrid}
          initial={reduce ? undefined : 'hidden'}
          whileInView={reduce ? undefined : 'visible'}
          viewport={{ once: true, margin: '-60px' }}
          variants={stagger}
        >
          {RESULTADOS.map((r, i) => (
            <motion.div key={i} className={styles.resultadoItem} variants={fadeUp}>
              <div className={styles.resultadoIcon}><r.Icon size={26} /></div>
              <p>{r.pre}{r.hi && <span className={styles.brandText}>{r.hi}</span>}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* CÓMO FUNCIONA */}
      <section id="metodologia" className={styles.section}>
        <Reveal className={styles.sectionHeading} variants={fadeUp}>
          <span className={styles.sectionHeadingLine} aria-hidden="true" />
          <h2 className={styles.sectionHeadingText}>CÓMO FUNCIONA (3 SESIONES)</h2>
        </Reveal>

        <motion.div
          className={styles.comoFuncionaRow}
          initial={reduce ? undefined : 'hidden'}
          whileInView={reduce ? undefined : 'visible'}
          viewport={{ once: true, margin: '-60px' }}
          variants={stagger}
        >
          {COMO_FUNCIONA.map((s, i) => (
            <React.Fragment key={s.num}>
              <motion.div className={styles.comoFuncionaCard} variants={fadeUp}>
                <span className={styles.comoFuncionaNum}>{s.num}</span>
                <div>
                  <div className={styles.comoFuncionaTitle}>{s.title}</div>
                  <div className={styles.comoFuncionaSub}>{s.sub}</div>
                </div>
              </motion.div>
              {i < COMO_FUNCIONA.length - 1 && <ArrowRight className={styles.comoFuncionaArrow} size={20} aria-hidden="true" />}
            </React.Fragment>
          ))}
        </motion.div>
      </section>

      {/* CTA INTERMEDIO */}
      <section className={styles.midCta}>
        <Reveal className={styles.midCtaInner} variants={fadeUp}>
          <p className={styles.midCtaText}>¿Quieres resultados así en tu equipo?</p>
          <a href={WA_GENERIC} target="_blank" rel="noopener noreferrer" className={styles.btnPrimary}>
            Solicitar propuesta personalizada <ArrowRight size={16} />
          </a>
        </Reveal>
      </section>

      {/* PARA QUIÉN ES */}
      <section id="para-quien-es" className={styles.quienEsSection}>
        <Reveal className={styles.quienEsImageWrap} variants={fadeOnly}>
          <Image
            src="/images/claude-para-empresas/quien-es/oficina-reunion-nocturna.webp"
            alt="Equipo de una empresa reunido en una sala de juntas"
            width={1774}
            height={887}
            className={styles.quienEsImage}
          />
        </Reveal>
        <Reveal className={styles.quienEsContent} variants={fadeUp}>
          <div className={styles.sectionHeading}>
            <span className={styles.sectionHeadingLine} aria-hidden="true" />
            <h2 className={styles.sectionHeadingText}>¿PARA QUIÉN ES?</h2>
          </div>
          <ul className={styles.quienEsList}>
            {PARA_QUIEN_ES.map((it) => (
              <li key={it}><Check size={17} /><span>{it}</span></li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* PREGUNTAS FRECUENTES */}
      <section id="preguntas" className={styles.section}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: FAQS.map((f) => ({
                '@type': 'Question',
                name: f.q,
                acceptedAnswer: { '@type': 'Answer', text: f.a },
              })),
            }),
          }}
        />
        <Reveal className={styles.sectionHeading} variants={fadeUp}>
          <span className={styles.sectionHeadingLine} aria-hidden="true" />
          <h2 className={styles.sectionHeadingText}>PREGUNTAS FRECUENTES</h2>
        </Reveal>

        <div className={styles.faqList}>
          {FAQS.map((f, i) => {
            const open = openFaq === i;
            return (
              <Reveal key={f.q} variants={fadeUp} delay={Math.min(i, 3) * 0.05} className={styles.faqItem}>
                <button
                  type="button"
                  className={styles.faqQuestion}
                  aria-expanded={open}
                  onClick={() => setOpenFaq(open ? null : i)}
                >
                  <span>{f.q}</span>
                  <ChevronDown size={18} className={`${styles.faqChevron} ${open ? styles.faqChevronOpen : ''}`} />
                </button>
                <div className={`${styles.faqAnswerWrap} ${open ? styles.faqAnswerWrapOpen : ''}`}>
                  <p className={styles.faqAnswer}>{f.a}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* INSTRUCTORA */}
      <section id="instructora" className={styles.instructorSection}>
        <Reveal className={styles.instructorPhotoCol} variants={fadeOnly}>
          <div className={styles.instructorPhotoWrap}>
            <Image
              src="/images/claude-para-empresas/instructor/elisa-rivadeneira-oficina.webp"
              alt="Elisa Rivadeneira, instructora de Claude para Empresas"
              width={1254}
              height={1254}
              className={styles.instructorPhoto}
              priority={false}
            />
          </div>
        </Reveal>
        <Reveal className={styles.instructorContent} variants={fadeUp}>
          <div className={styles.sectionHeading}>
            <span className={styles.sectionHeadingLine} aria-hidden="true" />
            <h2 className={styles.sectionHeadingText}>CONOCE A TU INSTRUCTORA</h2>
          </div>
          <h3 className={styles.instructorName}>{INSTRUCTOR.name}</h3>
          <p className={styles.instructorRole}>{INSTRUCTOR.role}</p>
          {INSTRUCTOR.bio.map((p, i) => (
            <p key={i} className={styles.instructorBio}>{p}</p>
          ))}
          <div className={styles.instructorQuote}>
            <Quote size={22} className={styles.instructorQuoteIcon} />
            <p>{INSTRUCTOR.quote}</p>
          </div>
        </Reveal>
      </section>

      {/* CTA FINAL */}
      <section className={styles.finalCta}>
        <Reveal className={styles.finalCtaInner} variants={fadeUp}>
          <h2 className={styles.finalCtaTitle}>
            Lleva el poder de Claude<br />a tu empresa
          </h2>
          <span className={styles.finalCtaDivider} aria-hidden="true" />
          <a href={WA_GENERIC} target="_blank" rel="noopener noreferrer" className={styles.btnPrimary}>
            <MessageCircle size={17} /> Solicitar propuesta personalizada <ArrowRight size={17} />
          </a>
        </Reveal>
      </section>

      {/* BOTÓN FIJO WHATSAPP (solo mobile) */}
      <a
        href={WA_GENERIC}
        target="_blank"
        rel="noopener noreferrer"
        className={`${styles.mobileStickyBar} ${scrolled ? styles.mobileStickyBarVisible : ''}`}
      >
        <MessageCircle size={18} /> Solicitar propuesta por WhatsApp
      </a>

      {/* FOOTER */}
      <footer className={styles.footer}>
        <div className={styles.footerTop}>
          <div className={styles.footerLogo}>
            <img src="/images/smartchatix-logo.png" alt="SmartChatix" />
          </div>
          <div className={styles.footerNav}>
            {NAV_LINKS.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
          </div>
        </div>
        <div className={styles.footerBottom}>
          <span>© {new Date().getFullYear()} SmartChatix. Todos los derechos reservados.</span>
          <div className={styles.footerBottomLinks}>
            <a href="/terminos-condiciones">Términos</a>
            <a href="/politica-privacidad">Aviso de privacidad</a>
            <a href={WA_GENERIC} target="_blank" rel="noopener noreferrer">Escríbenos por WhatsApp</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
