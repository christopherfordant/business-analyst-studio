import React, { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Sliders } from "lucide-react";
import { PAGES, hrefOf } from "@/lib/router";
import { PILOT, generatePilotData } from "@/data/cases/sinistresPilote";
import { computePilotKpis } from "@/lib/pilotKpis";
import { CASE_STUDY_METADATA } from "@/data/caseStudyData";
import { AboutDialog } from "@/components/common/NavigationAndModals";
import { JourneyFooter } from "@/components/journey/JourneyFooter";
import { Particles } from "./Particles";
import "./app.css";

const REPO = "https://github.com/christopherfordant/business-analyst-studio";
const PDF = `${REPO}/blob/main/docs/cas-sinistres/synthese-ba.pdf`;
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

function PartVisual({ route, kpis }) {
  if (route === "cas") {
    return (
      <span className="part-bars" aria-hidden="true">
        <span style={{ "--w": "100%" }}><i>AS-IS</i><b>30 min</b></span>
        <span style={{ "--w": "80%" }} className="is-target"><i>TO-BE</i><b>24 min</b></span>
      </span>
    );
  }
  if (route === "atelier") return <img className="part-thumb" src={preview} alt="" loading="lazy" />;
  if (route === "pilotage") {
    const rows = kpis.kpi06Monthly;
    return (
      <span className="part-columns" aria-hidden="true">
        {rows.map(r => <span key={r.mois} style={{ "--h": `${Math.max(6, r.kpi06)}%` }} className={r.kpi06 >= 61.1 ? "is-over" : ""} />)}
        <span className="part-threshold" style={{ "--h": "61.1%" }} />
      </span>
    );
  }
  return (
    <span className="part-counts" aria-hidden="true">
      <span><CountUp to={10} /> user stories</span><span><CountUp to={7} /> indicateurs</span><span><CountUp to={2} /> BPMN</span>
    </span>
  );
}

const PART_TEXT = {
  cas: "Cinq irritants, leur cause racine, et le processus en cinq étapes avant et après l'outil.",
  atelier: "Huit hypothèses à manipuler ; la ville en 3D recalcule la valeur créée et le cumul net mois par mois.",
  pilotage: "Six mois de pilote simulé contre une cellule témoin : sept indicateurs et la décision calculée.",
  detail: "Les options comparées, le BPMN 2.0 et la traçabilité de chaque besoin jusqu'à l'écran.",
};

/** Home (DEC-036): the question, the answer, the product, then the four parts of the case. */
export function Landing({ isAboutOpen, setIsAboutOpen }) {
  const kpis = useMemo(() => computePilotKpis(generatePilotData(), PILOT), []);
  const fin = kpis.windows.pilote.fin;
  const tilt = useTilt();
  const heroRef = useLive();
  return (
    <div className="landing" data-testid="journey">
      <a href="#main" className="skip-link" onClick={e => { e.preventDefault(); document.getElementById("main")?.focus(); }}>Aller au contenu</a>
      <header className="landing-nav">
        <a href={hrefOf("home")} className="brand focus-ring" aria-label="Business Analyst Studio, accueil">
          <span className="brand-mark" aria-hidden="true">BA</span>
          <span className="brand-word">studio.ba<span className="caret" aria-hidden="true" /></span>
        </a>
        <nav aria-label="Parties du cas" className="landing-links">
          {PAGES.map(p => <a key={p.route} href={hrefOf(p.route)} className="focus-ring">{p.name}</a>)}
        </nav>
        <a href={hrefOf("cas")} className="btn btn-primary btn-sm focus-ring">Ouvrir le cas<ArrowRight className="w-4 h-4" aria-hidden="true" /></a>
      </header>

      <main id="main" tabIndex={-1}>
        <section ref={heroRef} className="hero" aria-labelledby="hero-title" data-live="true">
          <div className="aurora" aria-hidden="true"><span /><span /><span /></div>
          <div className="hero-particles" aria-hidden="true"><Particles /></div>
          <h1 id="hero-title" data-testid="hero-main-title" className="hero-title" aria-label="Outiller la gestion des sinistres : à quelle condition ?"><SplitWords text="Outiller la gestion des sinistres : à quelle condition ?" /></h1>
          <p className="hero-answer">
            <strong>Oui, en pilote de 6 mois, si le temps libéré est réaffecté.</strong>{" "}
            Le travail complet d'un business analyst sur un assureur fictif : irritants, processus, user stories, indicateurs, SQL et décision vérifiée.
          </p>
          <div className="hero-actions">
            <a href={hrefOf("cas")} data-testid="hero-cta-explore-case" className="btn btn-primary focus-ring">Explorer le cas<ArrowRight className="w-4 h-4" aria-hidden="true" /></a>
            <a href={hrefOf("atelier")} data-testid="hero-cta-manipulate-scenario" className="btn btn-ghost focus-ring"><Sliders className="w-4 h-4" aria-hidden="true" />Manipuler le scénario</a>
          </div>
          <p className="hero-meta" data-testid="hero-eyebrow-label">Portfolio de business analyst · cas fictif d'assurance · données simulées</p>

          <div className="product-stage">
          <figure ref={tilt.ref} onPointerMove={tilt.onPointerMove} onPointerLeave={tilt.onPointerLeave} className="product-window">
            <div className="product-window-bar" aria-hidden="true">
              <span>studio.ba</span><span>/</span><span>Cas sinistres</span><span>/</span><b>L'atelier</b>
            </div>
            <img src={preview} alt="L'atelier : la ville en 3D montre, mois par mois, la valeur créée par l'outil (rangée arrière) et le cumul net après coûts (rangée avant), sur une même échelle en euros." />
          </figure>
          </div>
        </section>

        <section className="statement" aria-label="La conclusion du pilote">
          <ScrollSentence text={`Six minutes gagnées par dossier ne valent rien tant qu'elles ne sont pas réaffectées. Le pilote en a réaffecté ${nf(fin.kpi06)} %, au-dessus du seuil de 61,1 % : la règle fixée avant le démarrage dit ${kpis.verdict.toLowerCase()}.`} />
        </section>

        <section className="parts" aria-labelledby="parts-title">
          <h2 id="parts-title" className="parts-title">Le cas en quatre temps</h2>
          <ol className="parts-list">
            {PAGES.map(p => (
              <li key={p.route} className="part">
                <a href={hrefOf(p.route)} className="part-link focus-ring">
                  <span className="part-body">
                    <span className="part-num">{p.num}</span>
                    <span className="part-name">{p.name}</span>
                    <span className="part-text">{PART_TEXT[p.route]}</span>
                  </span>
                  <span className="part-visual parallax-soft"><PartVisual route={p.route} kpis={kpis} /></span>
                  <ArrowRight className="part-arrow" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ol>
        </section>

        <section className="method" aria-labelledby="method-title">
          <h2 id="method-title" className="method-title">La démarche</h2>
          <ol className="method-line">
            {CASE_STUDY_METADATA.approachSteps.map(s => (
              <li key={s.num}><span className="method-step">{s.title}</span><span className="method-text">{s.desc}</span></li>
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
