'use client';

import React from 'react';
import { motion, useReducedMotion, type Variants } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  Smartphone,
  Users2,
  Clock,
  ShieldCheck,
  CheckCircle2,
  Mic,
  Ear,
  Languages,
} from 'lucide-react';
import styles from './curso-aprende-ingles-con-claude.module.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/Footer';
import WhatsAppFloatingButton from '@/components/WhatsAppFloatingButton';

const CURSO_SLUG = 'aprende-ingles-con-claude';

const PARA_QUIEN = [
  'Hoteles y hospedajes: recepción, reservas y atención a huéspedes',
  'Restaurantes: servicio en mesa, pedidos y atención a comensales',
  'Pymes y equipos de atención al cliente, ventas o soporte en inglés',
  'Equipos con distintos niveles de inglés, desde cero hasta intermedio',
];

const PRACTICA_DIARIA = [
  {
    Icon: Mic,
    color: 'var(--blue)',
    bg: 'rgba(46, 111, 242, 0.12)',
    title: 'Conversación por voz',
    desc: 'Cada integrante conversa por voz con su coach de IA, que se adapta a su nivel, a su puesto de trabajo y corrige sus errores de gramática en el momento.',
  },
  {
    Icon: Ear,
    color: 'var(--violet)',
    bg: 'rgba(123, 47, 247, 0.12)',
    title: 'Ejercicios de oído',
    desc: 'Escuchar, ordenar frases, completar y encontrar el error — ejercicios cortos y lúdicos, no exámenes largos de escritura.',
  },
  {
    Icon: Languages,
    color: 'var(--fuchsia)',
    bg: 'rgba(230, 25, 179, 0.12)',
    title: 'Acompañamiento en español',
    desc: 'Si la persona casi no sabe inglés, el coach la acompaña en español y le enseña palabra por palabra, con vocabulario de su día a día.',
  },
  {
    Icon: Clock,
    color: 'var(--orange)',
    bg: 'rgba(255, 122, 24, 0.12)',
    title: 'A su propio ritmo',
    desc: 'Cada persona acuerda cuántos minutos practica al día (máximo 60) y el coach sostiene la conversación durante ese tiempo.',
  },
];

const SEGUIMIENTO = [
  'Asistencia día por día de cada integrante',
  'Minutos practicados frente al compromiso de cada persona',
  'Nivel estimado de cada integrante',
  'Temas de gramática que conviene reforzar',
  'A quién conviene animar hoy',
];

const FAQ = [
  {
    q: '¿Cuánto cuesta?',
    a: 'El precio depende del número de personas que participen. Cada grupo es de máximo 10 personas. Solicita una cotización y te la enviamos según el tamaño de tu equipo.',
  },
  {
    q: '¿Cuántas personas puede tener un grupo?',
    a: 'Cada grupo tiene un máximo de 10 personas.',
  },
  {
    q: '¿Qué pasa con los datos de mi equipo?',
    a: 'Se guardan los nombres y correos de cada integrante únicamente para el seguimiento de su empresa — no se comparten con otras empresas.',
  },
  {
    q: '¿Mi equipo necesita saber inglés para empezar?',
    a: 'No. Si una persona casi no sabe inglés, el coach la acompaña en español y le enseña palabra por palabra, con vocabulario de su día a día.',
  },
  {
    q: '¿La clase de arranque es presencial u online?',
    a: 'Como prefiera tu empresa: online, o presencial en tus oficinas.',
  },
  {
    q: '¿Qué necesita cada persona para practicar?',
    a: 'placeholder-plan-claude',
  },
];

interface CursoData {
  title?: string;
  whatsappMessage?: string | null;
}

const FALLBACK_TITLE = 'Aprende inglés con Claude';
const FALLBACK_WHATSAPP = 'Hola, quiero una cotización del curso de inglés para mi equipo';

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

export default function CursoAprendeInglesConClaudePage() {
  const [allCourses, setAllCourses] = React.useState<any[]>([]);
  const [curso, setCurso] = React.useState<CursoData | null>(null);
  const [showQuoteModal, setShowQuoteModal] = React.useState(false);
  const [quoteForm, setQuoteForm] = React.useState({ nombre: '', entidad: '', cargo: '', email: '', telefono: '' });
  const [sending, setSending] = React.useState(false);
  const [sent, setSent] = React.useState(false);
  const [sendError, setSendError] = React.useState(false);

  React.useEffect(() => {
    fetch('/api/public/courses')
      .then((res) => res.json())
      .then((data) => setAllCourses(data.courses || []))
      .catch(() => setAllCourses([]));
  }, []);

  React.useEffect(() => {
    fetch(`/api/public/courses/${CURSO_SLUG}`)
      .then((res) => res.json())
      .then((data) => setCurso(data.course || null))
      .catch(() => setCurso(null));
  }, []);

  const courseTitle = curso?.title || FALLBACK_TITLE;
  const whatsappMessage = curso?.whatsappMessage || FALLBACK_WHATSAPP;

  const openQuoteModal = () => {
    setSent(false);
    setSendError(false);
    setShowQuoteModal(true);
  };

  const handleQuoteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setSendError(false);
    try {
      const response = await fetch('/api/email/send-pilot-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(quoteForm),
      });
      if (response.ok) {
        setSent(true);
        setQuoteForm({ nombre: '', entidad: '', cargo: '', email: '', telefono: '' });
      } else {
        setSendError(true);
      }
    } catch {
      setSendError(true);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className={styles.page}>
      <Header showCursos={true} showServicios={false} courses={allCourses} />

      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroGrain} aria-hidden="true" />
        <div className={styles.heroGrid}>
          <div>
            <div className={styles.heroLabel}>INGLÉS PARA EQUIPOS · COACH DE IA</div>
            <h1 className={styles.heroTitle}>
              Tu equipo practica inglés todos los días.<br />
              <span className={styles.brandText}>Con un coach de IA, a su propio ritmo.</span>
            </h1>
            <p className={styles.heroText}>
              Cada integrante de tu equipo conversa por voz con Claude todos los días: se adapta a su nivel, a su puesto de trabajo y a sus errores. Tú ves el avance de todo tu equipo desde una sola cuenta.
            </p>
            <div className={styles.heroActions}>
              <button type="button" onClick={openQuoteModal} className={styles.btnPrimary}>
                Solicitar cotización <ArrowRight size={17} />
              </button>
            </div>
            <div className={styles.heroFeatureRow}>
              <div className={styles.heroFeatureItem}><Building2 size={17} /><span>Hoteles, restaurantes y pymes</span></div>
              <div className={styles.heroFeatureItem}><Users2 size={17} /><span>Grupos de máximo 10 personas</span></div>
              <div className={styles.heroFeatureItem}><Smartphone size={17} /><span>Práctica diaria desde el celular</span></div>
              <div className={styles.heroFeatureItem}><ShieldCheck size={17} /><span>Seguimiento para la empresa</span></div>
            </div>
          </div>

          <div className={styles.heroVisual}>
            <div className={styles.heroVisualPlaceholder}>
              <span className={styles.placeholder}>[IMAGEN DEL CURSO]</span>
            </div>
          </div>
        </div>
      </section>

      {/* PARA QUIÉN */}
      <section className={`${styles.section} ${styles.sectionWhite}`}>
        <div className={styles.inner}>
          <div className={styles.businessGrid}>
            <Reveal>
              <div className={styles.eyebrow}>Para quién es</div>
              <h2 className={styles.businessTitle}>
                Para equipos que atienden<br />en inglés <span className={styles.brandText}>todos los días.</span>
              </h2>
              <p className={styles.businessText}>
                Pensado para empresas cuyo equipo necesita comunicarse en inglés con clientes, huéspedes o proveedores — no para personas individuales.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <div className={styles.businessList}>
                {PARA_QUIEN.map((item, i) => (
                  <div key={i} className={styles.businessListItem}><CheckCircle2 size={18} /><span>{item}</span></div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CÓMO FUNCIONA */}
      <section className={`${styles.section} ${styles.sectionDark2}`}>
        <div className={styles.inner}>
          <Reveal>
            <div className={styles.eyebrow}>Cómo funciona</div>
            <h2 className={styles.businessTitle}>
              Empiezas con tu equipo,<br />luego <span className={styles.brandText}>cada persona practica a diario.</span>
            </h2>
            <p className={styles.businessText}>
              La clase de arranque se coordina contigo; después, la práctica diaria es individual, desde el celular de cada integrante.
            </p>
          </Reveal>
          <Reveal delay={0.1} className={styles.modalityRow}>
            <div className={styles.modalityCard}>
              <div className={styles.modalityIcon}><Building2 size={20} /></div>
              <h4>Clase de arranque</h4>
              <p>
                Online o presencial en tus oficinas, a elección de tu empresa. Duración: <span className={styles.placeholder}>[DURACIÓN DE LA CLASE DE ARRANQUE]</span>.
              </p>
            </div>
            <div className={styles.modalityCard}>
              <div className={styles.modalityIcon}><Smartphone size={20} /></div>
              <h4>Práctica diaria</h4>
              <p>Cada integrante conversa por voz con su coach de IA desde su celular, a su ritmo, los minutos que acuerde (máximo 60 al día).</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* QUÉ PRACTICA CADA PERSONA */}
      <section className={`${styles.section} ${styles.sectionWhite}`}>
        <div className={styles.inner}>
          <Reveal className={styles.takeawaysHeader}>
            <div className={styles.eyebrow}>Qué practica cada persona, todos los días</div>
            <h2 className={styles.takeawaysTitle}>Un coach de inglés que se adapta a cada integrante.</h2>
          </Reveal>

          <motion.div
            className={styles.takeawaysGrid}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={stagger}
          >
            {PRACTICA_DIARIA.map((t, i) => (
              <motion.div key={i} className={styles.takeawayCard} variants={fadeUp}>
                <div className={styles.takeawayIcon} style={{ background: t.bg, color: t.color }}>
                  <t.Icon size={24} />
                </div>
                <h4>{t.title}</h4>
                <p>{t.desc}</p>
              </motion.div>
            ))}
          </motion.div>

          <Reveal delay={0.15}>
            <div className={styles.pilotBanner}>
              <div className={styles.pilotBannerText}>
                <h3>Arranca con un piloto de 30 días</h3>
                <p>Así puedes ver cómo funciona con tu propio equipo antes de decidir continuar.</p>
              </div>
              <button type="button" onClick={openQuoteModal} className={styles.btnPrimary}>
                Solicitar cotización <ArrowRight size={17} />
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SEGUIMIENTO PARA LA EMPRESA */}
      <section className={`${styles.section} ${styles.sectionDark2}`}>
        <div className={styles.inner}>
          <div className={styles.businessGrid}>
            <Reveal>
              <div className={styles.eyebrow}>Seguimiento para la empresa</div>
              <h2 className={styles.businessTitle}>
                Tú ves el avance real<br />de <span className={styles.brandText}>tu equipo.</span>
              </h2>
              <p className={styles.businessText}>
                El dueño o responsable tiene su propia cuenta y ve solo a su equipo — nunca a otras empresas.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <div className={styles.businessList}>
                {SEGUIMIENTO.map((item, i) => (
                  <div key={i} className={styles.businessListItem}><CheckCircle2 size={18} /><span>{item}</span></div>
                ))}
              </div>
              <p className={styles.businessNote}>
                El nivel que muestra el seguimiento es una estimación orientativa, no una certificación.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className={`${styles.section} ${styles.sectionWhite}`}>
        <div className={styles.inner}>
          <Reveal className={styles.takeawaysHeader}>
            <div style={{ textAlign: 'center', margin: '0 auto' }}>
              <div className={styles.eyebrow} style={{ justifyContent: 'center' }}>Preguntas frecuentes</div>
            </div>
          </Reveal>
          <div className={styles.faqList}>
            {FAQ.map((item, i) => (
              <Reveal key={i} delay={i * 0.04} className={styles.faqItem}>
                <h4 className={styles.faqQuestion}>{item.q}</h4>
                <p className={styles.faqAnswer}>
                  {item.a === 'placeholder-plan-claude' ? (
                    <>Cada integrante practica desde su celular, con su propia cuenta. <span className={styles.placeholder}>[PLAN DE CLAUDE NECESARIO: verificar]</span></>
                  ) : item.a}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className={styles.finalCta}>
        <div className={styles.finalCtaTopBar}>
          <span className={styles.finalCtaLabel}>APRENDE INGLÉS CON CLAUDE</span>
          <span className={styles.finalCtaTagline}>Inglés diario para tu equipo, con seguimiento para ti.</span>
        </div>

        <Reveal className={styles.finalCtaContent}>
          <h2 className={styles.finalCtaTitle}>
            Dale a tu equipo el <span className={styles.brandText}>inglés</span><br />
            que su trabajo necesita.
          </h2>
          <p className={styles.finalCtaText}>
            Precio según el número de asistentes (máximo 10 por grupo). Arranca con un piloto de 30 días.
          </p>
          <button type="button" onClick={openQuoteModal} className={styles.btnPrimary}>
            Solicitar cotización <ArrowRight size={17} />
          </button>
        </Reveal>

        <div className={styles.finalCtaTimeline}>
          {[
            { title: 'Clase de arranque', desc: 'Online o presencial, a tu elección.' },
            { title: 'Práctica diaria', desc: 'Cada integrante, desde su celular.' },
            { title: 'Seguimiento', desc: 'Tú ves el avance de tu equipo.' },
            { title: 'Piloto de 30 días', desc: 'Pruébalo antes de decidir continuar.' },
          ].map((step) => (
            <div key={step.title} className={styles.finalCtaTimelineItem}>
              <div className={styles.finalCtaTimelineTitle}>{step.title}</div>
              <div className={styles.finalCtaTimelineDesc}>{step.desc}</div>
            </div>
          ))}
        </div>
      </section>

      <Footer />

      <WhatsAppFloatingButton message={whatsappMessage} />

      {/* MODAL: Solicitar cotización */}
      {showQuoteModal && (
        <div className={styles.modalOverlay} onClick={() => setShowQuoteModal(false)}>
          <div className={styles.modalCard} onClick={(e) => e.stopPropagation()}>
            <button type="button" className={styles.modalClose} onClick={() => setShowQuoteModal(false)} aria-label="Cerrar">×</button>

            {sent ? (
              <div className={styles.formSuccess}>
                ✅ ¡Solicitud enviada! Te contactaremos en menos de 24 horas para coordinar la cotización de {courseTitle.toLowerCase()}.
              </div>
            ) : (
              <>
                <h2 className={styles.modalTitle}>Solicitar cotización</h2>
                <p className={styles.modalText}>
                  Cuéntanos sobre tu empresa y te enviamos una cotización según el número de personas que participarán.
                </p>
                <form onSubmit={handleQuoteSubmit}>
                  <input
                    type="text"
                    placeholder="Nombre completo *"
                    required
                    value={quoteForm.nombre}
                    onChange={(e) => setQuoteForm({ ...quoteForm, nombre: e.target.value })}
                    className={styles.formField}
                  />
                  <input
                    type="text"
                    placeholder="Empresa *"
                    required
                    value={quoteForm.entidad}
                    onChange={(e) => setQuoteForm({ ...quoteForm, entidad: e.target.value })}
                    className={styles.formField}
                  />
                  <input
                    type="text"
                    placeholder="Cargo"
                    value={quoteForm.cargo}
                    onChange={(e) => setQuoteForm({ ...quoteForm, cargo: e.target.value })}
                    className={styles.formField}
                  />
                  <input
                    type="email"
                    placeholder="Correo electrónico *"
                    required
                    value={quoteForm.email}
                    onChange={(e) => setQuoteForm({ ...quoteForm, email: e.target.value })}
                    className={styles.formField}
                  />
                  <input
                    type="tel"
                    placeholder="Teléfono/WhatsApp *"
                    required
                    value={quoteForm.telefono}
                    onChange={(e) => setQuoteForm({ ...quoteForm, telefono: e.target.value })}
                    className={styles.formField}
                  />
                  {sendError && <p className={styles.formError}>No se pudo enviar la solicitud. Intenta de nuevo.</p>}
                  <button type="submit" disabled={sending} className={styles.formSubmit}>
                    {sending ? 'Enviando...' : 'Enviar solicitud'}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
