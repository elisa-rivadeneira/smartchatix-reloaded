'use client';

import React from 'react';
import { motion, useReducedMotion, type Variants } from 'framer-motion';
import {
  ArrowRight,
  MessageCircle,
  Check,
  Menu,
  X,
  ChevronDown,
  LayoutGrid,
  Smartphone,
  Workflow,
  Link2,
} from 'lucide-react';
import styles from './desarrollo-de-software.module.css';

// ============================================================
// Desarrollo de Software a Medida — landing de servicio (B2B).
// Portafolio honesto: solo los 2 proyectos reales que existen hoy,
// sin clientes ni cifras inventadas. Sin precios fijos (a diferencia
// de los cursos, el desarrollo a medida se cotiza por alcance).
// ============================================================

const WHATSAPP_NUMBER = '51967717179';
const waHref = (msg: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
const WA_GENERIC = waHref('Hola, quiero contarles sobre un proyecto de software para mi empresa');

const NAV_LINKS = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Qué hacemos', href: '#que-hacemos' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Cómo trabajamos', href: '#proceso' },
  { label: 'Para quién es', href: '#para-quien-es' },
  { label: 'Preguntas', href: '#preguntas' },
];

const HERO_FEATURES = ['Sistemas internos', 'Apps móviles', 'Automatización', 'Integraciones'];

const BUILD_ITEMS = [
  {
    Icon: LayoutGrid,
    title: 'Sistemas de gestión internos',
    desc: 'Para controlar lo que hoy manejas en hojas de cálculo o procesos manuales.',
  },
  {
    Icon: Smartphone,
    title: 'Apps móviles',
    desc: 'Para tus clientes, tu equipo en campo, o ambos.',
  },
  {
    Icon: Workflow,
    title: 'Automatización de procesos',
    desc: 'Tareas repetitivas que hoy le quitan tiempo a tu equipo.',
  },
  {
    Icon: Link2,
    title: 'Integraciones entre sistemas',
    desc: 'Para que tus herramientas se hablen entre sí, sin trabajo manual.',
  },
];

const PROJECTS = [
  {
    title: 'Gestor documentario y de contratos para mantenimiento de infraestructura pública',
    status: 'Plataforma completa y funcional',
    image: '/images/proyectos/nemaec-seguimiento-liquidacion.png',
    desc: 'Lleva el expediente completo de contratos de mantenimiento de infraestructura policial de principio a fin, para que el equipo a cargo no tenga que armar el seguimiento a mano en hojas de cálculo.',
    items: [
      'Seguimiento del expediente de cada contrato: actas de conformidad, informes de ampliación, adendas y liquidación final, sede por sede',
      'Redacción de cartas y oficios oficiales asistida por IA',
      'Bandeja centralizada de correspondencia (cartas, oficios, cartas recibidas)',
      'Vista en tiempo real de montos pagados y estado de cada expediente',
      'Acceso de solo lectura para consulta externa; edición restringida a usuarios autorizados',
    ],
  },
  {
    title: 'Risun — app de taxis para Juliaca',
    status: 'Por publicarse en Google Play',
    image: '/images/proyectos/risun-pedir-viaje.webp',
    desc: 'Una app de transporte pensada para Juliaca, con apps separadas para pasajeros y conductores.',
    items: [
      'App para pasajeros',
      'App para conductores',
      'Geolocalización en tiempo real',
      'En fase final: últimos ajustes y un mes de pruebas con usuarios reales antes de darla por terminada',
    ],
  },
];

const PROCESS = [
  { num: '01', title: 'Conversamos sobre tu necesidad', sub: 'Nos cuentas qué problema quieres resolver, sin compromiso.' },
  { num: '02', title: 'Te armamos una propuesta clara', sub: 'Alcance, tiempos y precio, antes de empezar.' },
  { num: '03', title: 'Construimos tu sistema', sub: 'Con apoyo de IA para avanzar más rápido, sin bajar la calidad.' },
  { num: '04', title: 'Entrega y soporte', sub: 'Tu sistema queda funcionando, con mantenimiento después del lanzamiento.' },
];

const PARA_QUIEN_ES = [
  'Empresas que necesitan un sistema que no existe armado en el mercado',
  'Equipos que ya probaron software genérico y no resolvió su problema real',
  'Negocios que quieren automatizar una parte específica de su operación',
  'Empresas que necesitan su propia app o plataforma, no una plantilla',
];

const FAQS = [
  {
    q: '¿Cuánto cuesta un desarrollo a medida?',
    a: 'Depende del alcance de tu proyecto. Conversamos primero sobre lo que necesitas y te damos una propuesta con precio y tiempos antes de empezar.',
  },
  {
    q: '¿Cuánto se demora un proyecto?',
    a: 'Varía según la complejidad: desde unas semanas para un sistema simple, hasta varios meses para una plataforma completa. Te damos un estimado real en la propuesta.',
  },
  {
    q: '¿Dan soporte después de entregar el proyecto?',
    a: 'Sí, ofrecemos mantenimiento y soporte continuo después del lanzamiento.',
  },
  {
    q: '¿Trabajan con empresas fuera de Lima?',
    a: 'Sí, trabajamos de forma remota con empresas en todo el Perú y en otros países de habla hispana.',
  },
  {
    q: '¿Qué tipo de software construyen?',
    a: 'Sistemas de gestión internos, apps móviles, automatización de procesos, integraciones entre plataformas y portales a medida.',
  },
  {
    q: '¿Usan inteligencia artificial en el desarrollo?',
    a: 'Sí, la usamos como herramienta para construir más rápido y con menos errores — eso nos permite ofrecerte mejores tiempos sin bajar la calidad.',
  },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};
const fadeOnly: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6, ease: 'easeOut' } },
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

export default function DesarrolloDeSoftwarePage() {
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
            Conversemos tu proyecto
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
              Conversemos tu proyecto
            </a>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section id="inicio" className={styles.hero}>
        <div className={styles.heroGrid}>
          <div>
            <motion.div initial="hidden" animate="visible" variants={reduce ? undefined : fadeUp} className={styles.heroEyebrow}>
              <span className={styles.heroEyebrowLine} aria-hidden="true" />DESARROLLO DE SOFTWARE A MEDIDA
            </motion.div>
            <motion.h1 initial="hidden" animate="visible" variants={reduce ? undefined : fadeUp} transition={{ delay: 0.15 }} className={styles.heroTitle}>
              Lo que tu empresa necesita, construido a medida
            </motion.h1>
            <motion.p initial="hidden" animate="visible" variants={reduce ? undefined : fadeUp} transition={{ delay: 0.15 }} className={styles.heroText}>
              Sistemas, apps y automatizaciones hechos para tu operación real — no una plantilla genérica. Usamos <span className={styles.brandText}>IA para construir más rápido</span>, sin bajar la calidad.
            </motion.p>
            <motion.div initial="hidden" animate="visible" variants={reduce ? undefined : fadeUp} transition={{ delay: 0.3 }}>
              <a href={WA_GENERIC} target="_blank" rel="noopener noreferrer" className={styles.btnPrimary}>
                <MessageCircle size={17} /> Cuéntanos qué necesitas <ArrowRight size={17} />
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
            <p className={styles.heroImagePlaceholder}>[ Foto pendiente ]</p>
          </motion.div>
        </div>
      </section>

      {/* QUÉ CONSTRUIMOS */}
      <section id="que-hacemos" className={styles.section}>
        <Reveal className={styles.sectionHeading} variants={fadeUp}>
          <span className={styles.sectionHeadingLine} aria-hidden="true" />
          <h2 className={styles.sectionHeadingText}>QUÉ CONSTRUIMOS</h2>
        </Reveal>

        <motion.div
          className={styles.buildGrid}
          initial={reduce ? undefined : 'hidden'}
          whileInView={reduce ? undefined : 'visible'}
          viewport={{ once: true, margin: '-60px' }}
          variants={stagger}
        >
          {BUILD_ITEMS.map((b) => (
            <motion.div key={b.title} className={styles.buildItem} variants={fadeUp}>
              <div className={styles.buildIcon}><b.Icon size={24} /></div>
              <h3>{b.title}</h3>
              <p>{b.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* PROYECTOS */}
      <section id="proyectos" className={styles.section}>
        <Reveal className={styles.sectionHeading} variants={fadeUp}>
          <span className={styles.sectionHeadingLine} aria-hidden="true" />
          <h2 className={styles.sectionHeadingText}>PROYECTOS</h2>
        </Reveal>

        <div className={styles.projectsGrid}>
          {PROJECTS.map((p) => (
            <Reveal key={p.title} variants={fadeUp} className={styles.projectCard}>
              <div className={styles.projectImageWrap}>
                <img src={p.image} alt={p.title} className={styles.projectImage} />
              </div>
              <span className={styles.projectStatus}>{p.status}</span>
              <h3 className={styles.projectTitle}>{p.title}</h3>
              <p className={styles.projectDesc}>{p.desc}</p>
              <ul className={styles.projectList}>
                {p.items.map((it) => (
                  <li key={it}><Check size={16} /><span>{it}</span></li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CÓMO TRABAJAMOS */}
      <section id="proceso" className={styles.section}>
        <Reveal className={styles.sectionHeading} variants={fadeUp}>
          <span className={styles.sectionHeadingLine} aria-hidden="true" />
          <h2 className={styles.sectionHeadingText}>CÓMO TRABAJAMOS</h2>
        </Reveal>

        <motion.div
          className={styles.processRow}
          initial={reduce ? undefined : 'hidden'}
          whileInView={reduce ? undefined : 'visible'}
          viewport={{ once: true, margin: '-60px' }}
          variants={stagger}
        >
          {PROCESS.map((s, i) => (
            <React.Fragment key={s.num}>
              <motion.div className={styles.processCard} variants={fadeUp}>
                <span className={styles.processNum}>{s.num}</span>
                <div className={styles.processTitle}>{s.title}</div>
                <div className={styles.processSub}>{s.sub}</div>
              </motion.div>
              {i < PROCESS.length - 1 && <ArrowRight className={styles.processArrow} size={20} aria-hidden="true" />}
            </React.Fragment>
          ))}
        </motion.div>
      </section>

      {/* PARA QUIÉN ES */}
      <section id="para-quien-es" className={styles.quienEsSection}>
        <Reveal className={styles.sectionHeading} variants={fadeUp}>
          <span className={styles.sectionHeadingLine} aria-hidden="true" />
          <h2 className={styles.sectionHeadingText}>¿PARA QUIÉN ES?</h2>
        </Reveal>
        <Reveal variants={fadeUp}>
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

      {/* CTA FINAL */}
      <section className={styles.finalCta}>
        <Reveal className={styles.finalCtaInner} variants={fadeUp}>
          <h2 className={styles.finalCtaTitle}>
            ¿Tienes una idea o un problema que un sistema podría resolver?
          </h2>
          <a href={WA_GENERIC} target="_blank" rel="noopener noreferrer" className={styles.btnPrimary}>
            <MessageCircle size={17} /> Cuéntanos tu proyecto <ArrowRight size={17} />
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
        <MessageCircle size={18} /> Cuéntanos tu proyecto por WhatsApp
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
