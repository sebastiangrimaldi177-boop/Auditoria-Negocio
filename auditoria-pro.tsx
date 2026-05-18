import { useState, useEffect, useRef } from "react";

const BRAND = "NEXUS CONSULTING";
const BRAND_SUB = "Consultoría Estratégica Digital";

const questions = [
  {
    id: "nombre",
    label: "¿Cuál es el nombre de tu negocio?",
    hint: "El nombre oficial o comercial con el que te conocen tus clientes.",
    type: "text",
    placeholder: "Ej. Distribuidora Ramírez S.A.",
  },
  {
    id: "giro",
    label: "Describe brevemente a qué se dedica tu empresa",
    hint: "Incluye productos o servicios, zona donde opera y tipo de clientes.",
    type: "textarea",
    placeholder: "Ej. Venta de materiales de construcción al mayoreo en Monterrey, principalmente a contratistas y constructoras medianas...",
  },
  {
    id: "tiempo",
    label: "¿Cuánto tiempo lleva operando el negocio?",
    hint: "Tiempo desde que abrieron al público o generaron su primer venta.",
    type: "select",
    options: ["Menos de 1 año", "1 – 2 años", "2 – 5 años", "5 – 10 años", "Más de 10 años"],
  },
  {
    id: "ingresos",
    label: "¿Cuál es el rango de ingresos mensuales aproximados?",
    hint: "No se compartirá con nadie. Es necesario para calibrar el análisis.",
    type: "select",
    options: [
      "Menos de $30,000 MXN",
      "$30,000 – $80,000 MXN",
      "$80,000 – $250,000 MXN",
      "$250,000 – $700,000 MXN",
      "Más de $700,000 MXN",
    ],
  },
  {
    id: "empleados",
    label: "¿Cuántas personas trabajan en la empresa?",
    hint: "Considera empleados de tiempo completo, medio tiempo y colaboradores fijos.",
    type: "select",
    options: ["Solo yo (solopreneur)", "2 – 5 personas", "6 – 20 personas", "21 – 60 personas", "Más de 60"],
  },
  {
    id: "digital",
    label: "¿Con qué presencia digital cuenta actualmente?",
    hint: "Selecciona todo lo que aplique a tu situación actual.",
    type: "multiselect",
    options: [
      "No tenemos presencia digital",
      "Solo número de WhatsApp",
      "Página de Facebook",
      "Cuenta de Instagram",
      "TikTok activo",
      "Sitio web propio",
      "Google My Business",
      "Tienda en línea (e-commerce)",
      "Anuncios pagados (Meta Ads / Google Ads)",
    ],
  },
  {
    id: "problema",
    label: "¿Cuál es el problema más urgente que enfrenta el negocio hoy?",
    hint: "Sé lo más específico posible. Esto es la base del diagnóstico.",
    type: "textarea",
    placeholder: "Ej. Las ventas bajaron 30% este trimestre, no conseguimos clientes nuevos y dependemos de solo 3 clientes grandes que representan el 80% de nuestros ingresos...",
  },
  {
    id: "competencia",
    label: "¿Quiénes son tus principales competidores?",
    hint: "Nombres de empresas, negocios locales o plataformas digitales con las que compites.",
    type: "text",
    placeholder: "Ej. Construrama, ferreterías locales del barrio, y pedidos por MercadoLibre",
  },
  {
    id: "diferenciador",
    label: "¿Por qué te eligen tus clientes sobre la competencia?",
    hint: "Tu propuesta de valor real, lo que dicen tus clientes cuando te recomiendan.",
    type: "textarea",
    placeholder: "Ej. Entregamos en 24 horas, damos crédito a 30 días, llevamos 15 años en el mercado y conocemos a todos los contratistas de la zona...",
  },
  {
    id: "meta",
    label: "¿Qué quiere lograr el negocio en los próximos 6 meses?",
    hint: "Puede ser financiero, operativo, de expansión o de estabilización.",
    type: "textarea",
    placeholder: "Ej. Aumentar ventas 40%, abrir una segunda sucursal, reducir dependencia de un solo cliente, contratar un equipo de ventas...",
  },
];

const SERVICES = [
  {
    icon: "◈",
    title: "Sitio Web Profesional",
    desc: "Diseño y desarrollo de tu página web con dominio, hosting y optimización SEO incluidos. Lista en 7 días.",
    price: "desde $4,500 MXN",
    tag: "MÁS SOLICITADO",
    color: "#22d3ee",
  },
  {
    icon: "◉",
    title: "Gestión de Redes Sociales",
    desc: "Creamos y publicamos contenido profesional en Instagram, Facebook y TikTok. 20 posts mensuales.",
    price: "desde $2,800 MXN/mes",
    tag: null,
    color: "#a78bfa",
  },
  {
    icon: "◎",
    title: "Google My Business + SEO Local",
    desc: "Optimizamos tu ficha de Google para que aparezcas primero cuando buscan tu servicio en tu ciudad.",
    price: "desde $1,800 MXN",
    tag: null,
    color: "#34d399",
  },
  {
    icon: "⬡",
    title: "Campañas de Publicidad Digital",
    desc: "Anuncios en Meta Ads y Google Ads con segmentación precisa. Gestión mensual y reporte de resultados.",
    price: "desde $3,500 MXN/mes",
    tag: null,
    color: "#fb923c",
  },
  {
    icon: "◇",
    title: "Tienda en Línea",
    desc: "E-commerce completo con catálogo, pagos en línea (Stripe/Conekta), envíos y panel de administración.",
    price: "desde $8,000 MXN",
    tag: null,
    color: "#f472b6",
  },
  {
    icon: "△",
    title: "Consultoría Estratégica",
    desc: "Sesión de 2 horas con estratega senior para priorizar acciones, revisar finanzas y definir plan de crecimiento.",
    price: "$1,200 MXN / sesión",
    tag: null,
    color: "#fbbf24",
  },
];

export default function App() {
  const [screen, setScreen] = useState("intro"); // intro | form | loading | result
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [report, setReport] = useState("");
  const [err, setErr] = useState("");
  const [multiSel, setMultiSel] = useState([]);
  const [animIn, setAnimIn] = useState(true);
  const inputRef = useRef(null);

  const q = questions[step];
  const total = questions.length;
  const pct = Math.round((step / total) * 100);

  useEffect(() => {
    if (screen === "form") {
      setAnimIn(false);
      setTimeout(() => setAnimIn(true), 50);
      setMultiSel(answers[q?.id] || []);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [step, screen]);

  function val() { return answers[q?.id] || ""; }

  function handleText(v) { setAnswers(p => ({ ...p, [q.id]: v })); }

  function toggleMulti(opt) {
    setMultiSel(prev => {
      const next = prev.includes(opt) ? prev.filter(x => x !== opt) : [...prev, opt];
      setAnswers(p => ({ ...p, [q.id]: next }));
      return next;
    });
  }

  function selectOption(opt) {
    setAnswers(p => ({ ...p, [q.id]: opt }));
    setTimeout(advance, 180);
  }

  function advance() {
    const cur = q.type === "multiselect" ? (answers[q.id] || []) : answers[q.id];
    const filled = q.type === "multiselect" ? cur.length > 0 : !!cur;
    if (!filled) return;
    if (step < total - 1) { setStep(s => s + 1); }
    else { generate(); }
  }

  function back() { if (step > 0) setStep(s => s - 1); }

  async function generate() {
    setScreen("loading");
    setErr("");

    const digitalSel = answers["digital"] || [];
    const hasWeb = digitalSel.some(d => d.toLowerCase().includes("sitio web") || d.toLowerCase().includes("e-commerce"));
    const hasSocial = digitalSel.some(d => d.toLowerCase().includes("facebook") || d.toLowerCase().includes("instagram") || d.toLowerCase().includes("tiktok"));
    const hasGMB = digitalSel.some(d => d.toLowerCase().includes("google"));
    const nada = digitalSel.includes("No tenemos presencia digital") || digitalSel.length === 0;

    const summary = questions.map(q2 => {
      const a = answers[q2.id];
      return `${q2.label}\nRespuesta: ${Array.isArray(a) ? a.join(", ") : a || "No especificado"}`;
    }).join("\n\n");

    const upsellContext = nada
      ? "IMPORTANTE: Este negocio NO tiene presencia digital. Al final del reporte menciona explícitamente que la falta de presencia digital es una brecha crítica y una oportunidad urgente que debe atenderse."
      : !hasWeb
      ? "IMPORTANTE: Este negocio no tiene sitio web propio. Menciona esto como una vulnerabilidad competitiva importante."
      : "";

    const prompt = `Eres el director de estrategia de una firma consultora de alto nivel especializada en PyMEs mexicanas. Tu análisis es directo, sofisticado y basado en datos reales del mercado mexicano.

${upsellContext}

Basándote en la siguiente información, genera una AUDITORÍA EMPRESARIAL ESTRATÉGICA completa. El reporte debe ser específico, honesto y accionable — no genérico.

───────────────────────
INFORMACIÓN DEL NEGOCIO
───────────────────────
${summary}

───────────────────────
ESTRUCTURA DEL REPORTE
───────────────────────
Usa exactamente estas secciones con sus emojis y encabezados. Sé específico y usa contexto mexicano cuando aplique.

## 🔍 DIAGNÓSTICO EJECUTIVO
2-3 párrafos directos: estado real del negocio, qué está funcionando y qué no. Sin rodeos.

## 📊 ANÁLISIS FODA ESTRATÉGICO
**FORTALEZAS** (3-4 puntos con explicación de por qué importan)
**OPORTUNIDADES** (3-4 puntos específicos del mercado actual mexicano)
**DEBILIDADES** (3-4 puntos honestos, incluyendo presencia digital si aplica)
**AMENAZAS** (3-4 puntos del entorno competitivo)

## 🚨 PROBLEMAS CRÍTICOS (por orden de urgencia)
Para cada uno: nombre del problema → impacto en el negocio → qué pasa si no se atiende.

## 🗓 PLAN DE ACCIÓN — 90 DÍAS
**SEMANA 1-2 — Estabilización**
Lista de 4 acciones concretas e inmediatas.

**MES 1 — Fundamentos**
Lista de 4 acciones para consolidar bases.

**MESES 2-3 — Crecimiento**
Lista de 4 acciones para escalar.

## 💡 OPORTUNIDADES DE INGRESOS INMEDIATAS
3 formas específicas de generar más ingresos con lo que ya tienen, sin inversión grande.

## ⚡ 5 QUICK WINS (esta semana)
Acciones que pueden ejecutar en los próximos 7 días con impacto visible en 30 días.

## 📈 KPIs ESENCIALES
5 métricas que deben revisar cada semana, cómo medirlas y cuál es el benchmark aceptable.

${!hasWeb || nada ? `## 🌐 BRECHA DIGITAL IDENTIFICADA
Explica específicamente cómo la falta de presencia digital está limitando el crecimiento de este negocio y qué están perdiendo frente a competidores con presencia digital. Sé concreto con ejemplos del sector.` : ""}

Mantén un tono de consultor senior: directo, profesional y sin clichés. Máximo 1,200 palabras en total.`;

    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{ role: "user", content: prompt }],
        }),
      });
      const data = await res.json();
      const text = data.content?.map(b => b.text || "").join("\n") || "";
      if (!text) throw new Error("empty");
      setReport(text);
      setScreen("result");
    } catch {
      setErr("Ocurrió un error al generar el reporte. Por favor intenta de nuevo.");
      setScreen("form");
      setStep(total - 1);
    }
  }

  function parseReport(text) {
    const lines = text.split("\n");
    const elements = [];
    let listItems = [];

    function flushList() {
      if (listItems.length > 0) {
        elements.push(
          <ul key={`ul-${elements.length}`} style={S.ul}>
            {listItems.map((item, i) => (
              <li key={i} style={S.li}><span style={S.liDot}>▸</span>{item}</li>
            ))}
          </ul>
        );
        listItems = [];
      }
    }

    lines.forEach((line, i) => {
      if (line.startsWith("## ")) {
        flushList();
        elements.push(<h2 key={i} style={S.h2}>{line.slice(3)}</h2>);
      } else if (line.startsWith("**") && line.endsWith("**")) {
        flushList();
        elements.push(<p key={i} style={S.bold}>{line.slice(2, -2)}</p>);
      } else if (line.startsWith("- ") || line.startsWith("• ")) {
        listItems.push(line.slice(2));
      } else if (line.match(/^\d+\. /)) {
        listItems.push(line.replace(/^\d+\. /, ""));
      } else if (line.trim() === "") {
        flushList();
        elements.push(<div key={i} style={{ height: "0.6rem" }} />);
      } else {
        flushList();
        elements.push(<p key={i} style={S.p}>{line}</p>);
      }
    });
    flushList();
    return elements;
  }

  const digitalAnswers = answers["digital"] || [];
  const needsWeb = !digitalAnswers.some(d => d.includes("Sitio web") || d.includes("e-commerce"));
  const needsSocial = !digitalAnswers.some(d => d.includes("Facebook") || d.includes("Instagram") || d.includes("TikTok"));
  const needsGMB = !digitalAnswers.some(d => d.includes("Google"));

  function relevantServices() {
    const all = [...SERVICES];
    const scored = all.map(s => {
      let score = 0;
      if (needsWeb && s.title.includes("Sitio Web")) score += 10;
      if (needsSocial && s.title.includes("Redes")) score += 8;
      if (needsGMB && s.title.includes("Google")) score += 7;
      return { ...s, score };
    });
    return scored.sort((a, b) => b.score - a.score);
  }

  return (
    <div style={S.root}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600&family=DM+Sans:wght@300;400;500&family=DM+Mono:wght@400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #060810; }
        ::selection { background: rgba(34,211,238,0.2); }
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes fadeUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }
        @keyframes pulse { 0%,100% { opacity:0.4; } 50% { opacity:1; } }
        @keyframes shimmer { 0% { background-position: -200% center; } 100% { background-position: 200% center; } }
        .q-enter { animation: fadeUp 0.35s ease forwards; }
        .btn-main:hover { transform: translateY(-2px); box-shadow: 0 8px 30px rgba(34,211,238,0.25) !important; }
        .btn-main:active { transform: translateY(0); }
        .opt-btn:hover { border-color: rgba(34,211,238,0.5) !important; background: rgba(34,211,238,0.05) !important; color: #e2f8fb !important; }
        .svc-card:hover { border-color: rgba(255,255,255,0.15) !important; transform: translateY(-3px); background: rgba(255,255,255,0.035) !important; }
        input, textarea { color: #e8f4f6 !important; }
        input::placeholder, textarea::placeholder { color: #3a4a52 !important; }
        input:focus, textarea:focus { border-color: rgba(34,211,238,0.35) !important; box-shadow: 0 0 0 3px rgba(34,211,238,0.06) !important; outline: none; }
        @media print {
          .no-print { display: none !important; }
          body { background: white !important; }
          * { color: black !important; border-color: #ccc !important; }
        }
        scrollbar-width: thin; scrollbar-color: #1a2530 #060810;
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-track { background: #060810; }
        ::-webkit-scrollbar-thumb { background: #1a2530; border-radius: 10px; }
      `}</style>

      {/* ── INTRO ── */}
      {screen === "intro" && (
        <div style={S.page}>
          <div style={S.introWrap}>
            <div style={S.topBar}>
              <span style={S.logo}>{BRAND}</span>
              <span style={S.logoSub}>{BRAND_SUB}</span>
            </div>
            <div style={S.heroDivider} />
            <div style={S.heroContent}>
              <p style={S.eyebrow}>DIAGNÓSTICO EMPRESARIAL · GRATUITO</p>
              <h1 style={S.heroTitle}>Auditoría Estratégica<br />para tu Negocio</h1>
              <p style={S.heroDesc}>
                Responde 10 preguntas en menos de 4 minutos. Nuestro sistema genera un diagnóstico completo con plan de acción personalizado, análisis FODA y recomendaciones estratégicas para tu empresa.
              </p>
              <div style={S.pillRow}>
                {["Diagnóstico FODA completo", "Plan 90 días", "Quick Wins", "Estrategia digital"].map(p2 => (
                  <span key={p2} style={S.pill}>{p2}</span>
                ))}
              </div>
              <button className="btn-main" style={S.btnMain} onClick={() => setScreen("form")}>
                Iniciar diagnóstico gratuito
                <span style={S.btnArrow}>→</span>
              </button>
              <p style={S.heroNote}>Confidencial · Sin registro · Resultados en ~45 segundos</p>
            </div>
            <div style={S.introStats}>
              {[["+200", "empresas diagnosticadas"], ["97%", "tasa de satisfacción"], ["48h", "tiempo promedio de respuesta"]].map(([n, l]) => (
                <div key={l} style={S.stat}>
                  <span style={S.statNum}>{n}</span>
                  <span style={S.statLabel}>{l}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── FORM ── */}
      {screen === "form" && (
        <div style={S.page}>
          <div style={S.formWrap}>
            {/* Header */}
            <div style={S.formHeader} className="no-print">
              <span style={S.logo}>{BRAND}</span>
              <div style={S.progRow}>
                <div style={S.progTrack}>
                  <div style={{ ...S.progFill, width: `${pct}%` }} />
                </div>
                <span style={S.progLabel}>{step + 1} / {total}</span>
              </div>
            </div>

            {/* Question */}
            <div key={step} className="q-enter" style={S.qBlock}>
              <p style={S.stepTag}>PREGUNTA {step + 1}</p>
              <h2 style={S.qLabel}>{q.label}</h2>
              {q.hint && <p style={S.qHint}>{q.hint}</p>}

              {q.type === "text" && (
                <input
                  ref={inputRef}
                  style={S.input}
                  value={val()}
                  onChange={e => handleText(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && val() && advance()}
                  placeholder={q.placeholder}
                />
              )}

              {q.type === "textarea" && (
                <textarea
                  ref={inputRef}
                  style={{ ...S.input, ...S.textarea }}
                  value={val()}
                  onChange={e => handleText(e.target.value)}
                  placeholder={q.placeholder}
                />
              )}

              {q.type === "select" && (
                <div style={S.optGrid}>
                  {q.options.map(opt => (
                    <button
                      key={opt}
                      className="opt-btn"
                      style={{ ...S.optBtn, ...(val() === opt ? S.optActive : {}) }}
                      onClick={() => selectOption(opt)}
                    >
                      <span style={val() === opt ? S.optDotActive : S.optDot} />
                      {opt}
                    </button>
                  ))}
                </div>
              )}

              {q.type === "multiselect" && (
                <>
                  <p style={S.multiHint}>Selecciona todas las que apliquen</p>
                  <div style={S.optGrid}>
                    {q.options.map(opt => {
                      const sel = multiSel.includes(opt);
                      return (
                        <button
                          key={opt}
                          className="opt-btn"
                          style={{ ...S.optBtn, ...(sel ? S.optActive : {}) }}
                          onClick={() => toggleMulti(opt)}
                        >
                          <span style={sel ? S.optDotActive : S.optDot} />
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </>
              )}

              {err && <p style={S.errMsg}>{err}</p>}

              <div style={S.navRow}>
                <button style={S.btnBack} onClick={back} disabled={step === 0}>
                  ← Anterior
                </button>
                {q.type !== "select" && (
                  <button
                    className="btn-main"
                    style={{
                      ...S.btnMain,
                      ...S.btnCompact,
                      opacity: (q.type === "multiselect" ? multiSel.length > 0 : !!val()) ? 1 : 0.35,
                    }}
                    disabled={q.type === "multiselect" ? multiSel.length === 0 : !val()}
                    onClick={advance}
                  >
                    {step === total - 1 ? "Generar Auditoría" : "Continuar"} →
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── LOADING ── */}
      {screen === "loading" && (
        <div style={{ ...S.page, ...S.centerPage }}>
          <div style={S.loadCard}>
            <div style={S.spinnerRing} />
            <h2 style={S.loadTitle}>Generando tu auditoría</h2>
            <p style={S.loadSub}>Nuestro sistema está analizando cada aspecto de tu empresa</p>
            <div style={S.loadSteps}>
              {["Procesando información del negocio", "Identificando brechas y oportunidades", "Calibrando con benchmarks del sector", "Redactando recomendaciones estratégicas"].map((s, i) => (
                <div key={s} style={{ ...S.loadStep, animationDelay: `${i * 0.7}s` }}>
                  <span style={S.loadDot} /> {s}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── RESULT ── */}
      {screen === "result" && (
        <div style={S.resultPage}>
          {/* Result Header */}
          <div style={S.resultHeader} className="no-print">
            <div style={S.resultHeaderInner}>
              <span style={S.logo}>{BRAND}</span>
              <div style={S.rhRight}>
                <button style={S.printBtn} onClick={() => window.print()}>⬇ Exportar PDF</button>
                <button style={S.restartBtn} onClick={() => { setScreen("intro"); setStep(0); setAnswers({}); setReport(""); }}>
                  Nueva auditoría
                </button>
              </div>
            </div>
          </div>

          <div style={S.resultBody}>
            {/* Title block */}
            <div style={S.reportTitle}>
              <p style={S.eyebrow}>REPORTE DE AUDITORÍA ESTRATÉGICA</p>
              <h1 style={S.reportName}>{answers.nombre || "Tu Empresa"}</h1>
              <p style={S.reportDate}>Generado el {new Date().toLocaleDateString("es-MX", { year: "numeric", month: "long", day: "numeric" })}</p>
            </div>

            {/* Report content */}
            <div style={S.reportContent}>
              {parseReport(report)}
            </div>

            {/* Services upsell */}
            <div style={S.upsellSection}>
              <div style={S.upsellHeader}>
                <p style={S.eyebrow}>SERVICIOS DISPONIBLES</p>
                <h2 style={S.upsellTitle}>
                  {needsWeb || needsSocial
                    ? "Detectamos oportunidades de mejora digital para tu negocio"
                    : "Lleva tu negocio al siguiente nivel"}
                </h2>
                <p style={S.upsellDesc}>
                  {needsWeb
                    ? `${answers.nombre || "Tu empresa"} no cuenta con sitio web propio. Esto representa una brecha competitiva significativa — más del 70% de los consumidores buscan en Google antes de comprar. Nuestro equipo puede resolverlo en 7 días.`
                    : "Complementa los hallazgos de tu auditoría con nuestros servicios especializados para PyMEs."}
                </p>
              </div>

              <div style={S.svcGrid}>
                {relevantServices().map((svc, i) => (
                  <div key={svc.title} className="svc-card" style={{ ...S.svcCard, ...(i === 0 && svc.score > 0 ? S.svcFeatured : {}) }}>
                    {svc.tag && <span style={{ ...S.svcTag, color: svc.color, borderColor: svc.color + "44", background: svc.color + "11" }}>{svc.tag}</span>}
                    <span style={{ ...S.svcIcon, color: svc.color }}>{svc.icon}</span>
                    <h3 style={S.svcTitle}>{svc.title}</h3>
                    <p style={S.svcDesc}>{svc.desc}</p>
                    <div style={S.svcFooter}>
                      <span style={{ ...S.svcPrice, color: svc.color }}>{svc.price}</span>
                      <button style={{ ...S.svcBtn, borderColor: svc.color + "60", color: svc.color }}
                        onClick={() => window.open(`https://wa.me/5255298597722?text=Hola%2C%20me%20interesa%20el%20servicio%20de%20${encodeURIComponent(svc.title)}%20que%20vi%20en%20la%20auditor%C3%ADa`, '_blank')}>
                        Más información →
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div style={S.ctaBlock}>
                <p style={S.ctaText}>¿Tienes preguntas sobre tu auditoría o nuestros servicios?</p>
                <button className="btn-main" style={{ ...S.btnMain, width: "auto", padding: "0.9rem 2.5rem" }}
                  onClick={() => window.open('https://wa.me/5255298597772?text=Hola%2C%20acab%C3%A9%20mi%20auditor%C3%ADa%20y%20quisiera%20hablar%20con%20un%20asesor', '_blank')}>
                  Hablar con un asesor → 
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const S = {
  root: {
    minHeight: "100vh",
    background: "#060810",
    fontFamily: "'DM Sans', sans-serif",
    color: "#c8d8dc",
  },
  page: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "2rem 1rem",
  },
  centerPage: { flexDirection: "column" },

  // ─ INTRO ─
  introWrap: {
    maxWidth: "700px",
    width: "100%",
    background: "linear-gradient(145deg, #0c1018 0%, #0a0e16 100%)",
    border: "1px solid rgba(255,255,255,0.06)",
    borderRadius: "24px",
    overflow: "hidden",
    boxShadow: "0 60px 120px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,255,255,0.04)",
  },
  topBar: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "1.5rem 2.5rem",
    borderBottom: "1px solid rgba(255,255,255,0.05)",
  },
  logo: {
    fontFamily: "'DM Mono', monospace",
    fontSize: "0.72rem",
    letterSpacing: "0.2em",
    color: "#22d3ee",
    fontWeight: 500,
  },
  logoSub: {
    fontFamily: "'DM Mono', monospace",
    fontSize: "0.65rem",
    letterSpacing: "0.1em",
    color: "#2a4a52",
  },
  heroDivider: {
    height: "3px",
    background: "linear-gradient(90deg, #22d3ee, #0ea5e9, #7c3aed, transparent)",
    opacity: 0.6,
  },
  heroContent: { padding: "3.5rem 2.5rem 2rem" },
  eyebrow: {
    fontFamily: "'DM Mono', monospace",
    fontSize: "0.62rem",
    letterSpacing: "0.2em",
    color: "#22d3ee",
    opacity: 0.7,
    marginBottom: "1rem",
  },
  heroTitle: {
    fontFamily: "'Playfair Display', Georgia, serif",
    fontSize: "clamp(2.2rem, 5vw, 3.2rem)",
    fontWeight: 500,
    color: "#eef4f6",
    lineHeight: 1.18,
    marginBottom: "1.5rem",
    letterSpacing: "-0.01em",
  },
  heroDesc: {
    fontSize: "1rem",
    lineHeight: 1.75,
    color: "#6a8a92",
    marginBottom: "2rem",
    maxWidth: "500px",
  },
  pillRow: { display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "2.5rem" },
  pill: {
    background: "rgba(34,211,238,0.07)",
    border: "1px solid rgba(34,211,238,0.15)",
    color: "#22d3ee",
    fontSize: "0.72rem",
    fontFamily: "'DM Mono', monospace",
    letterSpacing: "0.05em",
    padding: "0.3rem 0.8rem",
    borderRadius: "100px",
  },
  btnMain: {
    background: "linear-gradient(135deg, #22d3ee 0%, #0ea5e9 100%)",
    color: "#030a0c",
    border: "none",
    borderRadius: "10px",
    padding: "1rem 2rem",
    fontSize: "0.95rem",
    fontWeight: 600,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "0.6rem",
    width: "100%",
    justifyContent: "center",
    letterSpacing: "0.02em",
    transition: "transform 0.2s, box-shadow 0.2s",
    fontFamily: "'DM Sans', sans-serif",
    boxShadow: "0 4px 20px rgba(34,211,238,0.2)",
  },
  btnCompact: { width: "auto", padding: "0.8rem 1.6rem" },
  btnArrow: { fontSize: "1.1rem" },
  heroNote: {
    fontFamily: "'DM Mono', monospace",
    fontSize: "0.65rem",
    color: "#2a4050",
    letterSpacing: "0.1em",
    textAlign: "center",
    marginTop: "1rem",
  },
  introStats: {
    display: "flex",
    borderTop: "1px solid rgba(255,255,255,0.04)",
    padding: "1.5rem 2.5rem",
    gap: "2rem",
  },
  stat: { display: "flex", flexDirection: "column", gap: "0.2rem" },
  statNum: {
    fontFamily: "'Playfair Display', serif",
    fontSize: "1.6rem",
    color: "#eef4f6",
    fontWeight: 500,
  },
  statLabel: {
    fontFamily: "'DM Mono', monospace",
    fontSize: "0.6rem",
    color: "#2a4050",
    letterSpacing: "0.1em",
    textTransform: "uppercase",
  },

  // ─ FORM ─
  formWrap: {
    maxWidth: "640px",
    width: "100%",
    background: "linear-gradient(145deg, #0c1018, #0a0e16)",
    border: "1px solid rgba(255,255,255,0.06)",
    borderRadius: "24px",
    overflow: "hidden",
    boxShadow: "0 60px 120px rgba(0,0,0,0.8)",
  },
  formHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "1.2rem 2rem",
    borderBottom: "1px solid rgba(255,255,255,0.05)",
    gap: "1.5rem",
  },
  progRow: { display: "flex", alignItems: "center", gap: "0.8rem", flex: 1, justifyContent: "flex-end" },
  progTrack: {
    flex: 1,
    maxWidth: "200px",
    height: "2px",
    background: "rgba(255,255,255,0.06)",
    borderRadius: "100px",
    overflow: "hidden",
  },
  progFill: {
    height: "100%",
    background: "linear-gradient(90deg, #22d3ee, #0ea5e9)",
    borderRadius: "100px",
    transition: "width 0.4s ease",
  },
  progLabel: {
    fontFamily: "'DM Mono', monospace",
    fontSize: "0.65rem",
    color: "#2a4a52",
    letterSpacing: "0.1em",
    whiteSpace: "nowrap",
  },
  qBlock: { padding: "2.5rem 2rem 2rem" },
  stepTag: {
    fontFamily: "'DM Mono', monospace",
    fontSize: "0.6rem",
    letterSpacing: "0.2em",
    color: "#22d3ee",
    opacity: 0.5,
    marginBottom: "0.8rem",
  },
  qLabel: {
    fontFamily: "'Playfair Display', serif",
    fontSize: "clamp(1.2rem, 3vw, 1.55rem)",
    fontWeight: 400,
    color: "#eef4f6",
    lineHeight: 1.4,
    marginBottom: "0.6rem",
  },
  qHint: {
    fontSize: "0.82rem",
    color: "#3a5560",
    lineHeight: 1.6,
    marginBottom: "1.5rem",
  },
  multiHint: {
    fontSize: "0.75rem",
    fontFamily: "'DM Mono', monospace",
    color: "#2a4050",
    letterSpacing: "0.05em",
    marginBottom: "0.8rem",
  },
  input: {
    width: "100%",
    background: "rgba(255,255,255,0.025)",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "10px",
    padding: "0.9rem 1rem",
    fontSize: "0.95rem",
    fontFamily: "'DM Sans', sans-serif",
    outline: "none",
    transition: "border-color 0.2s, box-shadow 0.2s",
  },
  textarea: { minHeight: "110px", resize: "vertical", lineHeight: 1.7 },
  optGrid: { display: "flex", flexDirection: "column", gap: "0.5rem" },
  optBtn: {
    background: "rgba(255,255,255,0.02)",
    border: "1px solid rgba(255,255,255,0.07)",
    borderRadius: "10px",
    padding: "0.75rem 1rem",
    color: "#6a8a92",
    fontSize: "0.88rem",
    cursor: "pointer",
    textAlign: "left",
    display: "flex",
    alignItems: "center",
    gap: "0.7rem",
    fontFamily: "'DM Sans', sans-serif",
    transition: "all 0.15s",
  },
  optActive: {
    background: "rgba(34,211,238,0.06)",
    border: "1px solid rgba(34,211,238,0.3)",
    color: "#22d3ee",
  },
  optDot: {
    width: "7px", height: "7px",
    borderRadius: "50%",
    border: "1.5px solid rgba(255,255,255,0.15)",
    flexShrink: 0,
  },
  optDotActive: {
    width: "7px", height: "7px",
    borderRadius: "50%",
    background: "#22d3ee",
    flexShrink: 0,
    boxShadow: "0 0 8px rgba(34,211,238,0.5)",
  },
  navRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: "2rem",
    gap: "1rem",
  },
  btnBack: {
    background: "none",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "8px",
    color: "#3a5560",
    padding: "0.7rem 1.1rem",
    cursor: "pointer",
    fontSize: "0.82rem",
    fontFamily: "'DM Sans', sans-serif",
    transition: "all 0.15s",
  },
  errMsg: { color: "#f87171", fontSize: "0.8rem", marginTop: "0.8rem", fontFamily: "'DM Mono', monospace" },

  // ─ LOADING ─
  loadCard: {
    maxWidth: "440px",
    width: "100%",
    background: "linear-gradient(145deg, #0c1018, #0a0e16)",
    border: "1px solid rgba(255,255,255,0.06)",
    borderRadius: "24px",
    padding: "3rem 2.5rem",
    textAlign: "center",
    boxShadow: "0 60px 120px rgba(0,0,0,0.8)",
  },
  spinnerRing: {
    width: "52px", height: "52px",
    border: "2px solid rgba(255,255,255,0.04)",
    borderTop: "2px solid #22d3ee",
    borderRadius: "50%",
    animation: "spin 0.9s linear infinite",
    margin: "0 auto 1.8rem",
  },
  loadTitle: {
    fontFamily: "'Playfair Display', serif",
    fontSize: "1.5rem",
    color: "#eef4f6",
    fontWeight: 400,
    marginBottom: "0.6rem",
  },
  loadSub: { fontSize: "0.85rem", color: "#3a5560", marginBottom: "2rem", lineHeight: 1.6 },
  loadSteps: { display: "flex", flexDirection: "column", gap: "0.7rem", textAlign: "left" },
  loadStep: {
    fontSize: "0.8rem",
    fontFamily: "'DM Mono', monospace",
    color: "#2a4a52",
    display: "flex",
    alignItems: "center",
    gap: "0.7rem",
    animation: "fadeUp 0.5s ease forwards",
    opacity: 0,
    letterSpacing: "0.02em",
  },
  loadDot: {
    width: "5px", height: "5px",
    background: "#22d3ee",
    borderRadius: "50%",
    flexShrink: 0,
    animation: "pulse 1.5s ease infinite",
  },

  // ─ RESULT ─
  resultPage: { minHeight: "100vh", background: "#060810" },
  resultHeader: {
    background: "rgba(8,12,20,0.95)",
    borderBottom: "1px solid rgba(255,255,255,0.05)",
    backdropFilter: "blur(20px)",
    position: "sticky",
    top: 0,
    zIndex: 100,
    padding: "1rem 2rem",
  },
  resultHeaderInner: {
    maxWidth: "860px",
    margin: "0 auto",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "1rem",
  },
  rhRight: { display: "flex", gap: "0.7rem", alignItems: "center" },
  printBtn: {
    background: "none",
    border: "1px solid rgba(34,211,238,0.25)",
    borderRadius: "7px",
    color: "#22d3ee",
    padding: "0.5rem 1rem",
    fontSize: "0.75rem",
    fontFamily: "'DM Mono', monospace",
    cursor: "pointer",
    letterSpacing: "0.05em",
    transition: "all 0.15s",
  },
  restartBtn: {
    background: "none",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "7px",
    color: "#3a5560",
    padding: "0.5rem 1rem",
    fontSize: "0.75rem",
    fontFamily: "'DM Mono', monospace",
    cursor: "pointer",
    letterSpacing: "0.05em",
  },
  resultBody: { maxWidth: "860px", margin: "0 auto", padding: "3rem 1.5rem 5rem" },
  reportTitle: {
    borderBottom: "1px solid rgba(255,255,255,0.06)",
    paddingBottom: "2rem",
    marginBottom: "2.5rem",
  },
  reportName: {
    fontFamily: "'Playfair Display', serif",
    fontSize: "clamp(2rem, 5vw, 3rem)",
    color: "#eef4f6",
    fontWeight: 500,
    margin: "0.5rem 0 0.5rem",
    letterSpacing: "-0.01em",
  },
  reportDate: {
    fontFamily: "'DM Mono', monospace",
    fontSize: "0.65rem",
    color: "#2a4050",
    letterSpacing: "0.1em",
  },
  reportContent: {
    background: "rgba(255,255,255,0.015)",
    border: "1px solid rgba(255,255,255,0.05)",
    borderRadius: "16px",
    padding: "2.5rem",
    marginBottom: "3rem",
  },
  h2: {
    fontFamily: "'Playfair Display', serif",
    fontSize: "1.1rem",
    fontWeight: 500,
    color: "#eef4f6",
    borderBottom: "1px solid rgba(255,255,255,0.05)",
    paddingBottom: "0.6rem",
    margin: "2.2rem 0 1rem",
    letterSpacing: "0.01em",
  },
  bold: {
    fontFamily: "'DM Mono', monospace",
    fontSize: "0.72rem",
    letterSpacing: "0.12em",
    color: "#22d3ee",
    textTransform: "uppercase",
    margin: "1.2rem 0 0.4rem",
    opacity: 0.8,
  },
  ul: { listStyle: "none", margin: "0.3rem 0 0.8rem", padding: 0 },
  li: {
    display: "flex",
    gap: "0.7rem",
    fontSize: "0.9rem",
    lineHeight: 1.75,
    color: "#8aacb4",
    padding: "0.15rem 0",
  },
  liDot: { color: "#22d3ee", flexShrink: 0, opacity: 0.6, marginTop: "0.1rem" },
  p: { fontSize: "0.92rem", lineHeight: 1.8, color: "#7a9aa4", margin: "0.3rem 0" },

  // ─ UPSELL ─
  upsellSection: {
    background: "rgba(255,255,255,0.012)",
    border: "1px solid rgba(255,255,255,0.05)",
    borderRadius: "16px",
    padding: "2.5rem",
  },
  upsellHeader: { marginBottom: "2rem", borderBottom: "1px solid rgba(255,255,255,0.05)", paddingBottom: "1.5rem" },
  upsellTitle: {
    fontFamily: "'Playfair Display', serif",
    fontSize: "clamp(1.2rem, 3vw, 1.6rem)",
    fontWeight: 400,
    color: "#eef4f6",
    margin: "0.5rem 0 0.8rem",
    lineHeight: 1.35,
  },
  upsellDesc: { fontSize: "0.88rem", color: "#4a6a74", lineHeight: 1.75, maxWidth: "580px" },
  svcGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
    gap: "1rem",
    marginBottom: "2rem",
  },
  svcCard: {
    background: "rgba(255,255,255,0.02)",
    border: "1px solid rgba(255,255,255,0.07)",
    borderRadius: "12px",
    padding: "1.5rem",
    transition: "all 0.2s",
    cursor: "default",
    position: "relative",
  },
  svcFeatured: {
    background: "rgba(34,211,238,0.03)",
    border: "1px solid rgba(34,211,238,0.15)",
  },
  svcTag: {
    fontFamily: "'DM Mono', monospace",
    fontSize: "0.58rem",
    letterSpacing: "0.15em",
    border: "1px solid",
    borderRadius: "100px",
    padding: "0.2rem 0.6rem",
    display: "inline-block",
    marginBottom: "0.8rem",
  },
  svcIcon: { fontSize: "1.4rem", display: "block", marginBottom: "0.8rem" },
  svcTitle: {
    fontFamily: "'Playfair Display', serif",
    fontSize: "1rem",
    fontWeight: 500,
    color: "#d0e4e8",
    marginBottom: "0.5rem",
  },
  svcDesc: { fontSize: "0.8rem", color: "#3a5560", lineHeight: 1.65, marginBottom: "1.2rem" },
  svcFooter: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.5rem", flexWrap: "wrap" },
  svcPrice: {
    fontFamily: "'DM Mono', monospace",
    fontSize: "0.75rem",
    fontWeight: 500,
    letterSpacing: "0.03em",
  },
  svcBtn: {
    background: "none",
    border: "1px solid",
    borderRadius: "6px",
    padding: "0.3rem 0.7rem",
    fontSize: "0.72rem",
    cursor: "pointer",
    fontFamily: "'DM Mono', monospace",
    letterSpacing: "0.02em",
    transition: "all 0.15s",
  },
  ctaBlock: {
    borderTop: "1px solid rgba(255,255,255,0.05)",
    paddingTop: "1.8rem",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "1rem",
    flexWrap: "wrap",
  },
  ctaText: { fontSize: "0.9rem", color: "#4a6a74" },
};
