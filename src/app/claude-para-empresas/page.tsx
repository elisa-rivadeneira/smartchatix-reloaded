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
];

const HERO_FEATURES = ['Informes profesionales', 'Atención al cliente y ventas', 'Herramientas propias (artefactos)', 'Mayor productividad'];

const PROGRAMA_ESTANDAR = {
  title: 'Programa Estándar',
  sesiones: '3 Sesiones',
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
  desc: 'Profundiza, integra y crea soluciones propias con Claude.',
  note: 'Todo lo del programa estándar, y además:',
  items: [
    'Creación de herramientas y asistentes personalizados (artefactos)',
    'Integración con procesos de tu empresa',
    'Proyecto aplicado a un caso real de tu equipo',
  ],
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
              <span className={styles.heroEyebrowLine} aria-hidden="true" />CURSO EMPRESARIAL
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
          <span className={styles.sectionHeadingText}>ELIGE EL PROGRAMA PARA TU EQUIPO</span>
        </Reveal>

        <div className={styles.programsGrid}>
          <Reveal variants={fadeUp} className={styles.programCard}>
            <h3 className={styles.programTitle}>{PROGRAMA_ESTANDAR.title} –<br />{PROGRAMA_ESTANDAR.sesiones}</h3>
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
      </section>

      {/* RESULTADOS */}
      <section id="resultados" className={styles.section}>
        <Reveal className={styles.sectionHeading} variants={fadeUp}>
          <span className={styles.sectionHeadingLine} aria-hidden="true" />
          <span className={styles.sectionHeadingText}>RESULTADOS REALES PARA TU EMPRESA</span>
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
          <span className={styles.sectionHeadingText}>CÓMO FUNCIONA (3 SESIONES)</span>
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
            <span className={styles.sectionHeadingText}>¿PARA QUIÉN ES?</span>
          </div>
          <ul className={styles.quienEsList}>
            {PARA_QUIEN_ES.map((it) => (
              <li key={it}><Check size={17} /><span>{it}</span></li>
            ))}
          </ul>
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
