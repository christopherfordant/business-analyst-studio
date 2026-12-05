import React, { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Sliders } from "lucide-react";
import { PAGES, hrefOf } from "@/lib/router";
import { PILOT, generatePilotData } from "@/data/cases/sinistresPilote";
import { computePilotKpis } from "@/lib/pilotKpis";
import { CASE_STUDY_METADATA } from "@/data/caseStudyData";
import { AboutDialog } from "@/components/common/NavigationAndModals";
import { JourneyFooter } from "@/components/journey/JourneyFooter";
import { Particles } from "./Particles";
import { LandingHeader } from "./Header";
import { HeroSculpture } from "./HeroSculpture";
import { THRESHOLDS } from "@/lib/pilotKpis";
import { PROCESS_STEPS } from "@/data/caseStudyData";
import "./app.css";

const REPO = "https://github.com/christopherfordant/business-analyst-studio";
const DOCS = `${REPO}/blob/main/docs/cas-sinistres`;
const PDF = `${DOCS}/synthese-ba.pdf`;
const preview = `${import.meta.env.BASE_URL}previews/atelier-city.jpg`;
const nf = (v, d = 1) => v.toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d });


const calm = () => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

// React Bits "SplitText", re-implemented: words rise out of a blur one after the other.
function SplitWords({ text }) {
  return text.split(" ").map((w, i, all) => (
    <React.Fragment key={i}>
      <span className="split-word" style={{ "--i": i }}>{w}</span>{i < all.length - 1 ? " " : ""}
    </React.Fragment>
  ));
}

// React Bits "CountUp", re-implemented: counts from 0 once the number enters the viewport.
function CountUp({ to, duration = 900 }) {
  const ref = useRef(null);
  const [value, setValue] = useState(to);
  useEffect(() => {
    const el = ref.current;
    if (!el || calm() || typeof IntersectionObserver === "undefined") return undefined;
    setValue(0);
    let frame = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = t => {
        const k = Math.min(1, (t - t0) / duration);
        setValue(Math.round(to * (1 - Math.pow(1 - k, 3))));
        if (k < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(frame); };
  }, [to, duration]);
  return <b ref={ref}>{value}</b>;
}

// React Bits "TiltedCard", re-implemented: the window leans towards the pointer (fine pointers only).
function useTilt() {
  const ref = useRef(null);
  const onPointerMove = e => {
    if (e.pointerType !== "mouse" || calm()) return;
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--ry", `${(((e.clientX - r.left) / r.width) - 0.5) * 8}deg`);
    ref.current.style.setProperty("--rx", `${(0.5 - ((e.clientY - r.top) / r.height)) * 6}deg`);
  };
  const onPointerLeave = () => { ref.current.style.setProperty("--ry", "0deg"); ref.current.style.setProperty("--rx", "0deg"); };
  return { ref, onPointerMove, onPointerLeave };
}

// Ambient loops run only while their region is on screen.
function useLive() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return undefined;
    const io = new IntersectionObserver(([e]) => { el.dataset.live = e.isIntersecting ? "true" : "false"; });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

// The sentence that lights up word by word while it crosses the viewport (scroll-driven, CSS only).
function ScrollSentence({ text }) {
  const words = text.split(" ");
  return (
    <p className="scroll-sentence">
      {words.map((w, i) => (
        <span key={i} className="scroll-word" style={{ "--a": `${(i / words.length) * 60}%`, "--b": `${(i / words.length) * 60 + 14}%` }}>{w} </span>
      ))}
    </p>
  );
}

const PART_TEXT = {
  cas: "Cinq irritants, leur cause racine, et le processus en cinq étapes avant et après l'outil. Le gain se concentre sur la réception, la vérification et l'information de l'assuré.",
  atelier: "Huit hypothèses à manipuler ; la ville en 3D recalcule la valeur créée et le cumul net mois par mois. À 0 % de temps réaffecté, le projet perd de l'argent.",
  pilotage: "Six mois de pilote simulé contre une cellule témoin : sept indicateurs, trois requêtes SQL et une décision calculée par une règle fixée avant le démarrage.",
  detail: "Les options comparées et notées, le BPMN 2.0 AS-IS et TO-BE, et la traçabilité de chaque besoin jusqu'à l'écran qui le montre.",
};

// Chapter 01: the five steps, before (ghost) and after (teal), on one minute scale.
function CasVisual() {
  const max = Math.max(...PROCESS_STEPS.map(s => s.as_is_time));
  return (
    <div className="ch-cas" aria-hidden="true">
      <p className="ch-figure"><span>30</span><ArrowRight className="ch-figure-arrow" /><b>24</b><small>min par dossier</small></p>
      <ul className="ch-steps">
        {PROCESS_STEPS.map(s => (
          <li key={s.step} style={{ "--a": s.as_is_time / max, "--b": s.to_be_time / max }}>
            <span className="ch-step-name">{s.title}</span>
            <span className="ch-step-bar"><i /><b /></span>
            <span className="ch-step-time">{s.as_is_time} → {s.to_be_time}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Chapter 03: the pilot's KPI-06 columns against the payback threshold, and the computed decision.
function PilotVisual({ kpis }) {
  const fin = kpis.windows.pilote.fin;
  return (
    <div className="ch-pilot" aria-hidden="true">
      <div className="ch-pilot-head">
        <p className="ch-big">{nf(fin.kpi06)}<small>{"\u00a0%"}</small></p>
        <p className="ch-verdict">{kpis.verdictShort}</p>
      </div>
      <div className="ch-columns">
        {kpis.kpi06Monthly.map((r, i) => (
          <span key={r.mois} style={{ "--h": `${Math.max(4, r.kpi06)}%`, "--i": i }} className={r.kpi06 >= THRESHOLDS.payback12 ? "is-over" : ""}><em>{r.mois.slice(5)}</em></span>
        ))}
        <span className="ch-threshold" style={{ "--t": THRESHOLDS.payback12 / 100 }}><em>{"seuil 61,1\u00a0%"}</em></span>
      </div>
    </div>
  );
}

// Chapter 04: the deliverables as a small fanned stack of documents.
function DetailVisual() {
  return (
    <div className="ch-docs" aria-hidden="true">
      <div className="ch-doc is-back"><b>Matrice de traçabilité</b>{[0, 1, 2, 3, 4].map(i => <i key={i} />)}</div>
      <div className="ch-doc is-mid"><b>BPMN 2.0 · TO-BE</b>
        <svg viewBox="0 0 200 60"><circle cx="10" cy="30" r="6" /><rect x="26" y="20" width="34" height="20" rx="4" /><path d="M78 30l10-10 10 10-10 10z" /><rect x="114" y="8" width="34" height="18" rx="4" /><rect x="114" y="36" width="34" height="18" rx="4" /><circle cx="186" cy="30" r="7" /><path d="M16 30h10M60 30h18M98 30l16-13M98 30l16 15M148 17l31 9M148 45l31-11" /></svg>
      </div>
      <div className="ch-doc is-front"><b>User stories</b>
        {["US-01 Déclarer en ligne", "US-02 Pré-remplir le dossier", "US-04 Détecter les pièces manquantes", "US-10 Mesurer le temps réaffecté"].map(t => <span key={t}>{t}</span>)}
      </div>
      <p className="ch-counts"><span><CountUp to={10} /> user stories</span><span><CountUp to={7} /> indicateurs</span><span><CountUp to={2} /> BPMN</span></p>
    </div>
  );
}

/** Home (DEC-036): the question, the answer, the product, then the four parts of the case. */
export function Landing({ isAboutOpen, setIsAboutOpen }) {
  const kpis = useMemo(() => computePilotKpis(generatePilotData(), PILOT), []);
  const fin = kpis.windows.pilote.fin;
  const tilt = useTilt();
  const heroRef = useLive();
  return (
    <div className="landing" data-testid="journey">
      <a href="#main" className="skip-link" onClick={e => { e.preventDefault(); document.getElementById("main")?.focus(); }}>Aller au contenu</a>
      <LandingHeader />

      <main id="main" tabIndex={-1}>
        <section ref={heroRef} className="hero" aria-labelledby="hero-title" data-live="true">
          <div className="aurora" aria-hidden="true"><span /><span /><span /></div>
          <div className="hero-particles" aria-hidden="true"><Particles /></div>
          <div className="hero-copy">
            <h1 id="hero-title" data-testid="hero-main-title" className="hero-title" aria-label="Outiller la gestion des sinistres : à quelle condition ?"><SplitWords text={"Outiller la gestion des sinistres : à quelle condition ?"} /></h1>
            <p className="hero-answer">
              <strong>Oui, en pilote de 6 mois, si le temps libéré est réaffecté.</strong>{" "}
              Chez un assureur fictif, un sinistre simple coûte 30 minutes de gestionnaire et des semaines d'attente à l'assuré. Ce cas montre où part ce temps, ce qu'un outil peut en reprendre et à quelle condition il rapporte, de l'atelier avec les gestionnaires jusqu'au déploiement.
            </p>
            <div className="hero-actions">
              <a href={hrefOf("cas")} data-testid="hero-cta-explore-case" className="btn btn-primary focus-ring">Explorer le cas<ArrowRight className="w-4 h-4" aria-hidden="true" /></a>
              <a href={hrefOf("atelier")} data-testid="hero-cta-manipulate-scenario" className="btn btn-ghost focus-ring"><Sliders className="w-4 h-4" aria-hidden="true" />Manipuler le scénario</a>
            </div>
            <p className="hero-meta" data-testid="hero-eyebrow-label">Portfolio de business analyst · cas fictif d'assurance · données simulées</p>
          </div>
          <div className="hero-art">
            <HeroSculpture kpi06Monthly={kpis.kpi06Monthly} threshold={THRESHOLDS.payback12} verdict={kpis.verdictShort} kpi06={`${nf(fin.kpi06)}\u00a0%`} />
          </div>
        </section>

        <section className="statement" aria-label="La conclusion du pilote">
          <ScrollSentence text={`Six minutes gagnées par dossier ne valent rien tant qu'elles ne sont pas réaffectées. Le pilote en a réaffecté ${nf(fin.kpi06)} %, au-dessus du seuil de 61,1 % : la règle fixée avant le démarrage dit : ${kpis.verdictLabel.toLowerCase()}.`} />
        </section>

        <section className="parts" aria-labelledby="parts-title">
          <h2 id="parts-title" className="parts-title">Le cas en quatre temps</h2>
          <ol className="chapters">
            {PAGES.map(p => (
              <li key={p.route} className={`chapter is-${p.route}`}>
                <a href={hrefOf(p.route)} className="chapter-link focus-ring">
                  <span className="chapter-text">
                    <span className="chapter-num" aria-hidden="true">{p.num}</span>
                    <span className="chapter-name">{p.name}</span>
                    <span className="chapter-body">{PART_TEXT[p.route]}</span>
                    <span className="chapter-cta">Ouvrir {p.name.toLowerCase()}<ArrowRight className="w-4 h-4" aria-hidden="true" /></span>
                  </span>
                  <span className="chapter-visual">
                    {p.route === "cas" && <CasVisual />}
                    {p.route === "atelier" && (
                      <span className="product-stage">
                        <figure ref={tilt.ref} onPointerMove={tilt.onPointerMove} onPointerLeave={tilt.onPointerLeave} className="product-window">
                          <span className="product-window-bar" aria-hidden="true">
                            <span>studio.ba</span><span>/</span><span>Cas sinistres</span><span>/</span><b>L'atelier</b>
                          </span>
                          <img src={preview} loading="lazy" alt="L'atelier : la ville en 3D montre, mois par mois, la valeur créée par l'outil (rangée arrière) et le cumul net après coûts (rangée avant), sur une même échelle en euros." />
                        </figure>
                      </span>
                    )}
                    {p.route === "pilotage" && <PilotVisual kpis={kpis} />}
                    {p.route === "detail" && <DetailVisual />}
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </section>

        <section className="method" aria-labelledby="method-title">
          <h2 id="method-title" className="method-title">La démarche</h2>
          <ol className="method-line">
            {CASE_STUDY_METADATA.approachSteps.map(s => (
              <li key={s.num}><span className="method-num" aria-hidden="true">{s.num}</span><span className="method-step">{s.title}</span><span className="method-text">{s.desc}</span><a href={`${DOCS}/${s.doc}`} target="_blank" rel="noreferrer" className="method-doc focus-ring" aria-label={`${s.label} (${s.doc}, GitHub)`}>{s.label}<ArrowUpRight className="w-3 h-3" aria-hidden="true" /></a></li>
            ))}
          </ol>
        </section>

        <section className="closing" aria-labelledby="closing-title">
          <h2 id="closing-title" className="closing-title">Tout se vérifie : les chiffres, les requêtes, les choix.</h2>
          <div className="hero-actions">
            <a href={hrefOf("cas")} className="btn btn-primary focus-ring">Ouvrir le cas<ArrowRight className="w-4 h-4" aria-hidden="true" /></a>
            <a href={PDF} target="_blank" rel="noreferrer" className="btn btn-ghost focus-ring">Synthèse en 2 pages (PDF)<ArrowUpRight className="w-4 h-4" aria-hidden="true" /></a>
          </div>
        </section>
      </main>

      <JourneyFooter onAbout={() => setIsAboutOpen(true)} />
      <AboutDialog isOpen={isAboutOpen} onClose={() => setIsAboutOpen(false)} />
    </div>
  );
}
