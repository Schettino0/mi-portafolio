"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { PORTRAIT_SRC } from "@/lib/portrait";

type CaseType = "control" | "scada" | "optimizacion";
type Filter = "all" | CaseType;

type CaseItem = {
  number: string;
  type: CaseType;
  title: string;
  area: string;
  summary: string;
  details: string[];
  tags: string[];
};

const cases: CaseItem[] = [
  {
    number: "01",
    type: "control",
    title: "Integración de línea de molienda",
    area: "Automatización industrial · Planta de alimentos",
    summary:
      "Integración de equipos de molienda y separación a la plataforma de supervisión de la planta, para una operación más segura y ordenada de la línea.",
    details: [
      "Programación de lógica de control para operación automática y manual.",
      "Desarrollo de pantallas HMI basadas en diagramas de proceso para monitoreo en tiempo real.",
      "Implementación de enclavamientos de seguridad para equipos auxiliares.",
    ],
    tags: ["Plataforma SCADA", "HMI", "Control de procesos"],
  },
  {
    number: "02",
    type: "scada",
    title: "Migración de servidores SCADA",
    area: "Infraestructura SCADA · Planta de alimentos",
    summary:
      "Actualización integral de la plataforma de supervisión industrial a su versión más reciente, sin interrumpir la continuidad operativa.",
    details: [
      "Virtualización de los sistemas de gestión de producción por lotes.",
      "Validación de integridad de bases de datos e históricos.",
      "Configuración de reportes de producción por lotes.",
    ],
    tags: ["SCADA", "Virtualización", "Históricos"],
  },
  {
    number: "03",
    type: "control",
    title: "Control de proceso de tratamiento",
    area: "Control de procesos · Planta de alimentos",
    summary:
      "Integración de instrumentación y desarrollo de algoritmos para el cálculo de tiempos de proceso del producto.",
    details: [
      "Integración de sensores de temperatura y presión mediante protocolo industrial.",
      "Creación de objetos de supervisión para monitoreo de variables críticas.",
      "Implementación de lógica para cálculo dinámico de tiempo de residencia.",
    ],
    tags: ["PLC", "IO-Link", "Plataforma SCADA"],
  },
  {
    number: "04",
    type: "optimizacion",
    title: "Reducción de tiempos perdidos",
    area: "Optimización · Planta de alimentos",
    summary:
      "Mejora del sistema de control de rutas y de la gestión de cambios de receta, para minimizar los tiempos muertos en una línea de producción.",
    details: [
      "Lógica de gestión de órdenes de trabajo para equipos de enfriamiento.",
      "Automatización del direccionamiento basado en tablas de ingredientes.",
      "Sistema de registro automático de motivos de detención.",
    ],
    tags: ["PLC", "Control de rutas", "Registro de detenciones"],
  },
  {
    number: "05",
    type: "scada",
    title: "Interfaz HMI para producción por lotes",
    area: "Sistemas batch · Planta de alimentos",
    summary:
      "Desarrollo de interfaz avanzada para el control de dosificación y supervisión de unidades de proceso por lotes.",
    details: [
      "Gestión dinámica de recetas y control de agenda de producción.",
      "Monitoreo de precisión con algoritmos de control de tolerancia.",
      "Visualización de unidades mediante diagramas de secuencia interactivos.",
    ],
    tags: ["Sistemas batch", "Control de recetas", "Diseño HMI"],
  },
];

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "Todos · 5" },
  { id: "control", label: "Automatización y control · 2" },
  { id: "scada", label: "SCADA y HMI · 2" },
  { id: "optimizacion", label: "Optimización · 1" },
];

const stack = [
  "Allen-Bradley",
  "Studio 5000",
  "AVEVA System Platform",
  "FactoryTalk View",
  "Siemens TIA Portal",
  "Ignition",
  "React JS",
];

const navItems = [
  { id: "trayectoria", num: "01", label: "Trayectoria" },
  { id: "casos", num: "02", label: "Casos" },
  { id: "formacion", num: "03", label: "Formación" },
  { id: "contacto", num: "04", label: "Contacto" },
];

export default function Home() {
  const [clock, setClock] = useState("SCL --:--");
  const [progress, setProgress] = useState(0);
  const [filter, setFilter] = useState<Filter>("all");
  const [openCases, setOpenCases] = useState<Set<string>>(new Set(["01"]));
  const [contactOpen, setContactOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("e_schettino@icloud.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* sin acceso al portapapeles, el correo queda visible para copiarlo a mano */
    }
  };

  useEffect(() => {
    const tick = () => {
      try {
        const t = new Intl.DateTimeFormat("es-CL", {
          timeZone: "America/Santiago",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setClock(`SCL ${t}`);
      } catch {
        /* deja el marcador SCL --:-- */
      }
    };
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setProgress(max > 0 ? (h.scrollTop / max) * 100 : 0);
    };
    document.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => document.removeEventListener("scroll", onScroll);
  }, []);

  const toggleCase = (n: string) =>
    setOpenCases((prev) => {
      const next = new Set(prev);
      if (next.has(n)) next.delete(n);
      else next.add(n);
      return next;
    });

  const visibleCases = cases.filter((c) => filter === "all" || c.type === filter);

  return (
    <>
      <div id="progress" aria-hidden="true" style={{ width: `${progress}%` }} />

      <header>
        <div className="header-in">
          <a className="brand" href="#inicio">
            ES<em>.</em>
          </a>
          <nav aria-label="Secciones">
            {navItems.map((item) => (
              <a href={`#${item.id}`} key={item.id}>
                <b>{item.num}</b>
                {item.label}
              </a>
            ))}
          </nav>
          <span className="clock" title="Hora en Santiago de Chile">
            {clock}
          </span>
        </div>
      </header>

      <main id="inicio">
        {/* HERO */}
        <div className="hero">
          <div className="hero-top">
            <span className="status">
              <span className="dot" aria-hidden="true" /> Abierto a contacto profesional
            </span>
            <span>Ingeniería de proyectos</span>
            <span>Automatización &amp; software</span>
          </div>
          <div className="hero-grid">
            <div>
              <h1>
                Eduardo <span className="outline">Schettino</span>
              </h1>
              <p className="hero-role">
                Ingeniero de Automatización{" "}
                <span style={{ color: "var(--accent)" }}>&amp;</span> Software
              </p>
              <p className="hero-desc">
                Perfil construido en dos etapas: primero{" "}
                <strong>Ingeniería en Automatización y Robótica</strong>, luego{" "}
                <strong>Ingeniería en Computación e Informática</strong>. Enfocado en el
                aprendizaje continuo y en integrar tecnologías industriales y de software —
                del PLC en planta a la interfaz que lo opera.
              </p>
              <div className="hero-ctas">
                <a className="btn btn-solid" href="#casos">
                  Ver casos de estudio →
                </a>
                <a className="btn btn-ghost" href="#trayectoria">
                  Trayectoria
                </a>
              </div>
            </div>
            <figure className="photo-wrap" style={{ margin: 0 }}>
              <div className="photo-frame">
                <Image
                  src={PORTRAIT_SRC}
                  alt="Retrato de Eduardo Schettino con traje azul y estola universitaria al aire libre"
                  width={900}
                  height={1200}
                  priority
                />
              </div>
            </figure>
          </div>
          <div className="readout" aria-label="Datos clave">
            <div className="stat">
              <div className="num">02</div>
              <div className="lbl">Títulos de ingeniería</div>
            </div>
            <div className="stat">
              <div className="num">05</div>
              <div className="lbl">Casos de estudio</div>
            </div>
            <div className="stat">
              <div className="num">03</div>
              <div className="lbl">Plantas industriales intervenidas</div>
            </div>
            <div className="stat">
              <div className="num">
                2020<span>→</span>
              </div>
              <div className="lbl">Trayectoria desde</div>
            </div>
          </div>
        </div>

        {/* TICKER */}
        <div className="ticker" aria-hidden="true">
          <div className="ticker-track">
            {[0, 1].map((copy) => (
              <span key={copy}>
                {stack.map((item) => (
                  <span key={`${copy}-${item}`}>
                    {item} <i>◆</i>{" "}
                  </span>
                ))}
                &nbsp;
              </span>
            ))}
          </div>
        </div>

        {/* TRAYECTORIA */}
        <section id="trayectoria">
          <div className="sec-head">
            <span className="idx">/ 01</span>
            <h2>Trayectoria</h2>
            <p>Experiencia profesional en automatización industrial y robótica.</p>
          </div>

          <article className="job">
            <div className="job-when">
              Nov 2024 — Presente<span className="job-now">Actual</span>
            </div>
            <div>
              <h3>SCA Ingeniería Ltda.</h3>
              <div className="role">Ingeniero de Proyectos</div>
              <p className="lead">
                Participación integral en proyectos de automatización industrial, desde el
                levantamiento de requerimientos hasta la validación y puesta en marcha.
              </p>
              <ul>
                <li>
                  Programación de equipos Rockwell (<strong>PLC Allen-Bradley</strong>) en
                  Studio 5000.
                </li>
                <li>
                  Desarrollo de HMI mediante <strong>AVEVA System Platform IDE</strong> y
                  FactoryTalk View.
                </li>
                <li>
                  Ejecución de pruebas de <strong>comisionamiento</strong> y validación
                  funcional.
                </li>
                <li>Coordinación técnica, documentación para operación y soporte.</li>
              </ul>
            </div>
          </article>

          <article className="job">
            <div className="job-when">May 2020 — Ago 2023</div>
            <div>
              <h3>SODIMAC S.A</h3>
              <div className="role">Técnico en Automatización</div>
              <p className="lead">
                Colaboración en la implementación de vehículos sin tripulación para
                movimientos, almacenamiento de productos y logística de envíos a domicilio.
              </p>
              <ul>
                <li>
                  Apoyo en proyectos de robótica <strong>SBS y FLR</strong> con vehículos
                  autónomos.
                </li>
                <li>
                  Soporte a dos <strong>brazos robóticos ABB</strong> y sistema de
                  correas/poleas.
                </li>
                <li>Verificación de cambios ejecutados por desarrolladores extranjeros.</li>
                <li>
                  Desarrollo de macros en Excel para monitorear{" "}
                  <strong>KPIs de rendimiento</strong>.
                </li>
              </ul>
            </div>
          </article>
        </section>

        {/* CASOS */}
        <section id="casos">
          <div className="sec-head">
            <span className="idx">/ 02</span>
            <h2>Casos de estudio</h2>
            <p>
              Cinco intervenciones en plantas industriales. Filtra por tipo de proyecto y
              despliega el detalle.
            </p>
          </div>

          <div className="filters" role="group" aria-label="Filtrar casos por tipo de proyecto">
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                data-filter={f.id}
                aria-pressed={filter === f.id}
                onClick={() => setFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div id="caseList">
            {visibleCases.map((c) => {
              const open = openCases.has(c.number);
              return (
                <article className={`case${open ? " open" : ""}`} data-type={c.type} key={c.number}>
                  <button
                    className="case-head"
                    type="button"
                    aria-expanded={open}
                    onClick={() => toggleCase(c.number)}
                  >
                    <span className="case-num">{c.number}</span>
                    <span className="case-title">
                      {c.title}
                      <small>{c.area}</small>
                    </span>
                    <span className="case-toggle" aria-hidden="true">
                      {open ? "−" : "+"}
                    </span>
                  </button>
                  <div className="case-body">
                    <p>{c.summary}</p>
                    <ul>
                      {c.details.map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ul>
                    <div className="tags">
                      {c.tags.map((t) => (
                        <span className="tag" key={t}>
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
          {visibleCases.length === 0 && <p id="noCases">Sin casos para este filtro.</p>}
        </section>

        {/* FORMACIÓN */}
        <section id="formacion">
          <div className="sec-head">
            <span className="idx">/ 03</span>
            <h2>Formación &amp; herramientas</h2>
            <p>Dos ingenierías, una certificación AVEVA y el stack de planta y software.</p>
          </div>

          <div className="form-grid">
            <div>
              <div className="edu">
                <div className="yrs">2023 — 2025</div>
                <div>
                  <h3>Ing. Computación e Informática</h3>
                  <p>Universidad Andrés Bello</p>
                </div>
              </div>
              <div className="edu">
                <div className="yrs">2016 — 2020</div>
                <div>
                  <h3>Ing. Automatización y Robótica</h3>
                  <p>Universidad Andrés Bello</p>
                </div>
              </div>
              <div className="lang-row">
                <div>
                  <span className="mono">Idioma</span>Español — <strong>Nativo</strong>
                </div>
                <div>
                  <span className="mono">Idioma</span>Inglés — <strong>B1 Técnico</strong>
                </div>
              </div>
              <div className="cert">
                <Image
                  src="/Aveva_badge.jpg"
                  alt="Insignia de certificación AVEVA System Platform Professional"
                  width={84}
                  height={84}
                />
                <div>
                  <div className="k">Certificación · AVEVA Certified</div>
                  <h3>System Platform Professional</h3>
                  <p>
                    Certificación profesional en la plataforma de supervisión y control de
                    AVEVA.
                  </p>
                </div>
              </div>
            </div>

            <div className="skills">
              <div className="skill-group">
                <h3>
                  <span>A /</span> PLC · HMI · Control
                </h3>
                <div className="chips">
                  <span className="chip">Siemens TIA Portal</span>
                  <span className="chip">Allen-Bradley</span>
                  <span className="chip">Lectura de planos eléctricos</span>
                </div>
              </div>
              <div className="skill-group">
                <h3>
                  <span>B /</span> Plataformas SCADA
                </h3>
                <div className="chips">
                  <span className="chip">AVEVA System Platform</span>
                  <span className="chip">FactoryTalk View</span>
                  <span className="chip">OMI</span>
                </div>
              </div>
              <div className="skill-group">
                <h3>
                  <span>C /</span> Desarrollo de software
                </h3>
                <div className="chips">
                  <span className="chip">React JS</span>
                  <span className="chip">Backend Essentials</span>
                  <span className="chip">IBM AI Developer</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACTO */}
        <section className="contact" id="contacto">
          <div className="contact-box">
            <div className="k">/ 04 — Contacto</div>
            <h2>¿Tienes un proyecto?</h2>
            <p>
              Conversemos sobre lo próximo: una migración SCADA, una integración de línea o
              una HMI que la operación realmente quiera usar.
            </p>
            <div className="hero-ctas">
              <button
                className="btn btn-solid"
                type="button"
                onClick={() => setContactOpen((open) => !open)}
                aria-expanded={contactOpen}
              >
                {contactOpen ? "Ocultar datos de contacto" : "Ver datos de contacto →"}
              </button>
              <a className="btn btn-ghost" href="#casos">
                Revisar casos primero
              </a>
            </div>
            {contactOpen && (
              <div className="contact-data">
                <div className="contact-row">
                  <span className="k">Correo</span>
                  <a href="mailto:e_schettino@icloud.com">e_schettino@icloud.com</a>
                  <button className="copy-btn" type="button" onClick={copyEmail}>
                    {copied ? "Copiado ✓" : "Copiar"}
                  </button>
                </div>
                <div className="contact-row">
                  <span className="k">Teléfono</span>
                  <a href="tel:+56988895490">+56 9 8889 5490</a>
                </div>
                <div className="contact-row">
                  <span className="k">Ubicación</span>
                  <span>Santiago, Chile</span>
                </div>
              </div>
            )}
          </div>
        </section>

        <footer>
          <span>© Eduardo Schettino</span>
          <span>Automatización · SCADA · Software</span>
          <span className="sp">
            <a href="https://eduardoschettino.cl/" target="_blank" rel="noopener">
              eduardoschettino.cl ↗
            </a>
          </span>
        </footer>
      </main>
    </>
  );
}
