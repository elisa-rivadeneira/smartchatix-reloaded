'use client';

import React from 'react';
import Image from 'next/image';
import { motion, useReducedMotion, type Variants } from 'framer-motion';
import {
  ArrowRight,
  Menu,
  X,
  Mic,
  Ear,
  Layers,
  RefreshCw,
  Users2,
  Rocket,
  Target,
  LineChart,
  CheckCircle2,
  MessageSquareText,
  Headphones,
  ClipboardList,
  TrendingUp,
  MessagesSquare,
  Code2,
  Boxes,
  ShieldCheck,
} from 'lucide-react';
import styles from './english-master-coach.module.css';

// ============================================================
// English Master Coach — landing empresarial (B2B).
// Estructura y jerarquía siguen el brief y la referencia visual
// entregados por el cliente: hero oscuro 100vh, composición
// editorial asimétrica, seccciones claras/oscuras alternadas,
// transiciones curvas, sin precios, sin cifras ni testimonios
// inventados. Las imágenes finales llegan después, una por una;
// mientras tanto cada visual tiene un contenedor con su nombre
// descriptivo (ver /public/images/english-master-coach/*).
// ============================================================

const NAV_LINKS = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Solución', href: '#solucion' },
  { label: 'Beneficios', href: '#beneficios' },
  { label: 'Metodología', href: '#metodologia' },
  { label: 'Seguimiento', href: '#seguimiento' },
  { label: 'Contacto', href: '#contacto' },
];

const HERO_FEATURES = [
  { Icon: Mic, label: 'Conversación por voz' },
  { Icon: Headphones, label: 'Listening personalizado' },
  { Icon: LineChart, label: 'Seguimiento del aprendizaje' },
];

const CAPACIDADES = [
  { Icon: Mic, title: 'Conversación por voz', desc: 'Cada colaborador practica hablando, en situaciones cercanas a su trabajo real.' },
  { Icon: Ear, title: 'Listening inmersivo', desc: 'Ejercicios de comprensión auditiva adaptados al nivel de cada persona.' },
  { Icon: Layers, title: 'Ejercicios personalizados', desc: 'Actividades que se ajustan al nivel, los objetivos y el ritmo de cada colaborador.' },
  { Icon: LineChart, title: 'Seguimiento del aprendizaje', desc: 'La organización conoce la participación y evolución de su equipo.' },
];

const APRENDE_STEPS = [
  { Icon: MessageSquareText, title: 'Conversa', desc: 'Practica inglés en situaciones reales.' },
  { Icon: Ear, title: 'Escucha', desc: 'Desarrolla tu comprensión auditiva mediante ejercicios de listening.' },
  { Icon: ClipboardList, title: 'Practica', desc: 'Realiza actividades adaptadas a tus necesidades.' },
  { Icon: RefreshCw, title: 'Avanza', desc: 'Refuerza lo aprendido en nuevas conversaciones.' },
];

const BENEFICIOS = [
  { Icon: Users2, title: 'Potencia el talento', desc: 'Desarrolla las habilidades de comunicación en inglés de tus colaboradores.' },
  { Icon: TrendingUp, title: 'Mayor productividad', desc: 'Facilita la preparación para interactuar con clientes, proveedores y equipos internacionales.' },
  { Icon: Target, title: 'Aprendizaje personalizado', desc: 'Cada colaborador practica de acuerdo con sus objetivos y necesidades.' },
  { Icon: LineChart, title: 'Seguimiento del aprendizaje', desc: 'La organización puede conocer la participación y evolución de sus colaboradores.' },
];

const METODOLOGIA = [
  { num: '01', title: 'Diagnóstico', desc: 'Conocemos los objetivos, el nivel y las necesidades de la organización.' },
  { num: '02', title: 'Implementación', desc: 'Configuramos English Master Coach y facilitamos el acceso de los colaboradores.' },
  { num: '03', title: 'Capacitación', desc: 'Enseñamos a utilizar la plataforma y aprovechar las funcionalidades de Claude.' },
  { num: '04', title: 'Acompañamiento', desc: 'Brindamos orientación y seguimiento durante la experiencia.' },
];

const SEGUIMIENTO_INDICADORES = [
  { Icon: MessagesSquare, label: 'Participación y frecuencia' },
  { Icon: Mic, label: 'Conversaciones realizadas' },
  { Icon: Headphones, label: 'Ejercicios de listening' },
  { Icon: TrendingUp, label: 'Progreso individual' },
  { Icon: CheckCircle2, label: 'Retroalimentación del equipo' },
];

const MODALIDADES = [
  { title: 'Equipos pequeños', desc: 'Organizaciones que recién empiezan a incorporar inglés con IA en su día a día.' },
  { title: 'Equipos medianos', desc: 'Áreas o departamentos completos que necesitan comunicarse en inglés con regularidad.' },
  { title: 'Organizaciones completas', desc: 'Implementación a mayor escala, con acompañamiento continuo para toda la empresa.' },
];

const WHATSAPP_NUMBER = '51967717179';
const WHATSAPP_MESSAGE = 'Hola, quiero una propuesta empresarial de English Master Coach para mi empresa';
const WHATSAPP_HREF = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

function Reveal({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      variants={fadeUp}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}

function Curve({ fill, flip = false }: { fill: string; flip?: boolean }) {
  return (
    <div className={`${styles.curve} ${flip ? styles.curveFlip : ''}`} aria-hidden="true">
      <svg viewBox="0 0 1440 90" preserveAspectRatio="none">
        <path
          d="M0,32 C 220,80 420,0 720,28 C 1020,56 1230,4 1440,36 L1440,90 L0,90 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}

export default function EnglishMasterCoachPage() {
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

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
          <span className={styles.navLogoDivider} aria-hidden="true" />
          <span className={styles.navLogoProduct}>English Master Coach</span>
        </a>
        <div className={styles.navLinks}>
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} className={styles.navLink}>{l.label}</a>
          ))}
        </div>
        <div className={styles.navActions}>
          <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className={styles.navCta}>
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
            <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className={styles.mobileMenuCta}>
              Solicitar propuesta
            </a>
          </div>
        )}
      </nav>

      {/* 1. HERO */}
      <section id="inicio" className={styles.hero}>
        <Image
          src="/images/english-master-coach/hero/hero-cover-background.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className={styles.heroCoverBg}
        />
        <div className={styles.heroCoverOverlay} aria-hidden="true" />
        <div className={styles.heroGlow} aria-hidden="true" />
        <div className={styles.heroGrid}>
          <Reveal>
            <div className={styles.heroEyebrow}>Solución empresarial</div>
            <h1 className={styles.heroTitle}>
              El inglés de tu equipo evoluciona con <span className={styles.brandText}>inteligencia artificial.</span>
            </h1>
            <p className={styles.heroText}>
              Implementa English Master Coach en tu organización y brinda a tus colaboradores un entrenador de inglés personalizado, con conversaciones por voz, ejercicios de listening y aprendizaje adaptativo con IA.
            </p>
            <div className={styles.heroActions}>
              <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className={styles.btnPrimary}>
                Solicitar una propuesta empresarial <ArrowRight size={17} />
              </a>
              <a href="#solucion" className={styles.btnGhost}>Conocer cómo funciona</a>
            </div>
            <div className={styles.heroFeatureRow}>
              {HERO_FEATURES.map((f, i) => (
                <div key={i} className={styles.heroFeatureItem}><f.Icon size={16} /><span>{f.label}</span></div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1} className={styles.heroVisual}>
            <div className={styles.heroWaveform} aria-hidden="true">
              {Array.from({ length: 22 }, (_, i) => (
                <span
                  key={i}
                  className={styles.heroWaveformBar}
                  style={{ '--h': 0.25 + ((i * 37) % 70) / 100, '--d': `${((i * 53) % 110) / 100}s` } as React.CSSProperties}
                />
              ))}
            </div>
            <div className={styles.heroImageWrap}>
              <Image
                src="/images/english-master-coach/hero/hero-floating-subject.webp"
                alt="English Master Coach — entrenador de inglés con IA, conversación por voz en laptop"
                width={1672}
                height={941}
                className={styles.heroImage}
                priority
              />
            </div>
          </Reveal>
        </div>
      </section>

      <Curve fill="var(--bg-white)" />

      {/* 2. QUÉ ES */}
      <section id="solucion" className={`${styles.section} ${styles.sectionWhite}`}>
        <div className={styles.inner}>
          <div className={styles.asymGrid}>
            <Reveal>
              <div className={styles.eyebrow}>¿Qué es English Master Coach?</div>
              <h2 className={styles.sectionTitle}>Un entrenador de inglés que se adapta a cada colaborador.</h2>
              <p className={styles.sectionText}>
                English Master Coach es un entrenador de inglés impulsado por inteligencia artificial, diseñado para el entorno laboral. Combina conversaciones por voz, práctica de listening y actividades personalizadas que se adaptan al nivel, los objetivos y el ritmo de cada colaborador.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <div className={styles.productImageWrap}>
                <Image
                  src="/images/english-master-coach/product/persona-practicando-ingles.webp"
                  alt="Colaborador practicando inglés por voz con English Master Coach"
                  width={1672}
                  height={941}
                  className={styles.productImage}
                />
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <div className={styles.capacidadesGrid}>
              {CAPACIDADES.map((c, i) => (
                <div key={i} className={styles.capacidadCard}>
                  <div className={styles.capacidadIcon}><c.Icon size={20} /></div>
                  <h4>{c.title}</h4>
                  <p>{c.desc}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. ASÍ APRENDE TU EQUIPO — franja compacta */}
      <section className={`${styles.section} ${styles.sectionOff} ${styles.compactSection}`}>
        <div className={styles.inner}>
          <Reveal>
            <div className={styles.eyebrow}>Así aprende tu equipo</div>
            <h2 className={styles.sectionTitleSmall}>Una experiencia de aprendizaje continua.</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className={styles.stepsRow}>
              {APRENDE_STEPS.map((s, i) => (
                <React.Fragment key={s.title}>
                  <div className={styles.stepItem}>
                    <div className={styles.stepIcon}><s.Icon size={20} /></div>
                    <h4>{s.title}</h4>
                    <p>{s.desc}</p>
                  </div>
                  {i < APRENDE_STEPS.length - 1 && <span className={styles.stepConnector} aria-hidden="true" />}
                </React.Fragment>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <Curve fill="var(--bg-dark-2)" />

      {/* 4. BENEFICIOS — franja oscura */}
      <section id="beneficios" className={`${styles.section} ${styles.sectionDark2}`}>
        <div className={styles.inner}>
          <Reveal>
            <div className={styles.eyebrow}>Beneficios para tu empresa</div>
            <h2 className={styles.sectionTitle}>
              Más que aprender inglés, <span className={styles.brandText}>desarrollar capacidades</span> para comunicarse mejor.
            </h2>
          </Reveal>
          <motion.div
            className={styles.beneficiosList}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={stagger}
          >
            {BENEFICIOS.map((b, i) => (
              <motion.div key={i} className={styles.beneficioRow} variants={fadeUp}>
                <div className={styles.beneficioIcon}><b.Icon size={20} /></div>
                <div className={styles.beneficioRowTitle}>{b.title}</div>
                <p className={styles.beneficioRowDesc}>{b.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <Curve fill="var(--bg-white)" flip />

      {/* 5. METODOLOGÍA — editorial, alternando texto/imagen */}
      <section id="metodologia" className={`${styles.section} ${styles.sectionWhite}`}>
        <div className={styles.inner}>
          <div className={styles.asymGridReverse}>
            <Reveal delay={0.1} className={styles.metodologiaVisual}>
              <div className={styles.productImageWrap}>
                <Image
                  src="/images/english-master-coach/business/equipo-capacitacion.webp"
                  alt="Equipo de una empresa en una sesión de capacitación de English Master Coach"
                  width={1754}
                  height={897}
                  className={styles.productImage}
                />
              </div>
            </Reveal>
            <Reveal>
              <div className={styles.eyebrow}>Metodología de implementación</div>
              <h2 className={styles.sectionTitle}>Implementación sencilla, acompañamiento continuo.</h2>
              <div className={styles.metodologiaList}>
                {METODOLOGIA.map((m, i) => (
                  <div key={m.num} className={styles.metodologiaItem}>
                    <div className={styles.metodologiaMarker}>
                      <span className={styles.metodologiaNum}>{m.num}</span>
                      {i < METODOLOGIA.length - 1 && <span className={styles.metodologiaLine} />}
                    </div>
                    <div>
                      <div className={styles.metodologiaItemTitle}>{m.title}</div>
                      <p className={styles.metodologiaItemDesc}>{m.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6. SEGUIMIENTO DEL APRENDIZAJE */}
      <section id="seguimiento" className={`${styles.section} ${styles.sectionOff}`}>
        <div className={styles.inner}>
          <div className={styles.asymGrid}>
            <Reveal>
              <div className={styles.productImageWrap}>
                <Image
                  src="/images/english-master-coach/tracking/seguimiento-dashboard-ilustrativo.webp"
                  alt="Ilustración conceptual del panel de seguimiento de English Master Coach"
                  width={1672}
                  height={941}
                  className={styles.productImage}
                />
              </div>
              <p className={styles.illustrativeNote}>Representación ilustrativa. No muestra datos reales ni conversaciones privadas de los colaboradores.</p>
            </Reveal>
            <Reveal delay={0.1}>
              <div className={styles.eyebrow}>Seguimiento del aprendizaje</div>
              <h2 className={styles.sectionTitle}>Visibilidad sobre la participación y el progreso.</h2>
              <p className={styles.sectionText}>
                Facilitamos información sobre la actividad de los colaboradores y su experiencia de aprendizaje para ayudar a la organización a acompañar el proceso.
              </p>
              <div className={styles.indicadoresList}>
                {SEGUIMIENTO_INDICADORES.map((ind, i) => (
                  <div key={i} className={styles.indicadorItem}><ind.Icon size={17} /><span>{ind.label}</span></div>
                ))}
              </div>
              <p className={styles.privacyNote}>
                <ShieldCheck size={15} /> Se respeta la privacidad de las conversaciones individuales: no se muestran conversaciones privadas al empleador.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <Curve fill="var(--bg-dark)" />

      {/* 7. MODALIDADES DE IMPLEMENTACIÓN */}
      <section id="planes" className={`${styles.section} ${styles.sectionDark}`}>
        <div className={styles.inner}>
          <Reveal>
            <div className={styles.eyebrow}>Modalidades de implementación</div>
            <h2 className={styles.sectionTitle}>Una solución adaptada a tu organización.</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className={styles.modalidadesRow}>
              {MODALIDADES.map((m, i) => (
                <div key={i} className={styles.modalidadItem}>
                  <div className={styles.modalidadItemTitle}>{m.title}</div>
                  <p className={styles.modalidadItemDesc}>{m.desc}</p>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className={styles.btnPrimary} style={{ marginTop: '2.4rem' }}>
              Conversemos sobre tu equipo <ArrowRight size={17} />
            </a>
          </Reveal>
        </div>
      </section>

      {/* 8. EVOLUCIÓN TECNOLÓGICA — secundaria, discreta */}
      <section className={`${styles.section} ${styles.sectionDark} ${styles.evolucionSection}`}>
        <div className={styles.inner}>
          <Reveal>
            <div className={styles.evolucionHeader}>
              <h3 className={styles.evolucionTitle}>Y esto puede ser el comienzo.</h3>
              <p className={styles.evolucionText}>
                English Master Coach es nuestro punto de partida. SmartChatix también puede acompañar a tu organización en nuevas iniciativas de creación tecnológica y desarrollo de soluciones con inteligencia artificial.
              </p>
            </div>
            <div className={styles.evolucionRow}>
              <div className={styles.evolucionItem}>
                <Code2 size={16} />
                <div>
                  <div className={styles.evolucionItemTitle}>Build with Claude</div>
                  <p className={styles.evolucionItemDesc}>Capacitación para que los equipos aprendan a crear herramientas y aplicaciones con IA.</p>
                </div>
              </div>
              <div className={styles.evolucionItem}>
                <Boxes size={16} />
                <div>
                  <div className={styles.evolucionItemTitle}>AI Business Solutions</div>
                  <p className={styles.evolucionItemDesc}>Diseño y desarrollo de aplicaciones e integraciones tecnológicas a medida.</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 9. CTA FINAL — panorámico */}
      <section id="contacto" className={styles.finalCta}>
        <div className={styles.finalCtaBg} aria-hidden="true">
          <Image
            src="/images/english-master-coach/cta/paisaje-montanas-atardecer.webp"
            alt=""
            fill
            sizes="100vw"
            className={styles.finalCtaImage}
          />
        </div>
        <div className={styles.finalCtaOverlay} aria-hidden="true" />
        <Reveal className={styles.finalCtaContent}>
          <h2 className={styles.finalCtaTitle}>¿Listos para impulsar el inglés de su equipo?</h2>
          <p className={styles.finalCtaText}>
            Conversemos sobre los objetivos de tu organización y diseñemos una propuesta de implementación a tu medida.
          </p>
          <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className={styles.btnPrimary}>
            Solicitar una propuesta empresarial <ArrowRight size={17} />
          </a>
        </Reveal>
      </section>

      {/* FOOTER */}
      <footer className={styles.footer}>
        <div className={styles.footerTop}>
          <div className={styles.footerLogo}>
            <img src="/images/smartchatix-logo.png" alt="SmartChatix" />
            <span className={styles.footerLogoProduct}>English Master Coach</span>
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
            <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer">Escríbenos por WhatsApp</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
