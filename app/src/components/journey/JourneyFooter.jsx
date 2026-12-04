import React, { useEffect, useRef } from "react";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { JOURNEY_STEPS } from "@/components/common/NavigationAndModals";
import { announceNavigation } from "@/lib/scrollToSection";

const REPO = "https://github.com/christopherfordant/business-analyst-studio";
const DOCS = `${REPO}/blob/main/docs/cas-sinistres`;

// Key figures of the case, all from the fictitious pilot (lot 4) and the case framing.
const FIGURES = [
  ["30 → 24 min", "par dossier"],
  ["1 413", "dossiers fictifs"],
  ["67,6 %", "temps libéré réaffecté"],
  ["−5,8 min", "effet attribuable à l'outil"],
  ["10", "user stories tracées"],
  ["3", "requêtes SQL vérifiées"],
  ["2", "processus BPMN 2.0"],
];

const DELIVERABLES = [
  ["Synthèse BA (PDF, 2 pages)", `${DOCS}/synthese-ba.pdf`],
  ["Cadrage", `${DOCS}/cadrage.md`],
  ["User stories", `${DOCS}/user-stories.md`],
  ["Données et SQL", `${DOCS}/donnees/README.md`],
];

/** Footer: terminal verdict, ticker of the case figures, map of the journey, giant lit wordmark. */
export function JourneyFooter({ onAbout }) {
  const root = useRef(null);
  const word = useRef(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return undefined;
    // inview: first appearance (one-shot effects); visible: ambient ticker runs only while on screen.
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.dataset.inview = "true"; el.dataset.visible = "true"; } else delete el.dataset.visible;
    }, { threshold: 0.05 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const light = e => {
    const r = word.current.getBoundingClientRect();
    word.current.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
    word.current.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
  };
  const toTop = () => scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });

  return (
    <footer ref={root} className="site-footer" data-testid="site-footer">
      <div className="footer-inner">
        <div className="footer-terminal" aria-label="Verdict du pilote : généraliser, KPI-06 67,6 % au-dessus du seuil de 61,1 %">
          <span className="prompt" aria-hidden="true">$</span>
          <span className="cmd" aria-hidden="true">ba verdict --cas sinistres --pilote 6m</span>
          <span className="out" aria-hidden="true">
            → <strong>Généraliser</strong> · KPI-06 67,6 % ≥ 61,1 % · données fictives<span className="caret" />
          </span>
        </div>
      </div>

      <div className="footer-ticker" aria-label="Chiffres clés du cas">
        <ul className="ticker-track">
          {[0, 1].map(copy => FIGURES.map(([value, label]) => (
            <li key={`${copy}-${value}`} aria-hidden={copy === 1 ? "true" : undefined}>
              <strong>{value}</strong> {label}
              <span className="ticker-star" aria-hidden="true">✦</span>
            </li>
          )))}
        </ul>
      </div>

      <div className="footer-inner footer-grid">
        <div className="footer-brand">
          <p className="footer-tagline">De l'irritant à la décision, <em>chaque chiffre se vérifie.</em></p>
          <p className="footer-small">Business Analyst Studio · portfolio de Christopher Fordant · cas fictif d'assurance, données et formules simulées · licence MIT</p>
        </div>
        <nav aria-label="Parcours (pied de page)" className="footer-col">
          <p className="footer-head">Le parcours</p>
          {JOURNEY_STEPS.map(s => (
            <a key={s.id} href={`#${s.id}`} onClick={() => announceNavigation(s.id)} className="footer-link focus-ring"><span className="step-num">{s.num}</span>{s.name}</a>
          ))}
        </nav>
        <nav aria-label="Livrables" className="footer-col">
          <p className="footer-head">Livrables</p>
          {DELIVERABLES.map(([label, href]) => (
            <a key={href} href={href} target="_blank" rel="noreferrer" className="footer-link focus-ring">{label}<ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" /></a>
          ))}
        </nav>
        <nav aria-label="Projet" className="footer-col">
          <p className="footer-head">Projet</p>
          <a href={REPO} target="_blank" rel="noreferrer" className="footer-link focus-ring">Code sur GitHub<ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" /></a>
          <a href={`${import.meta.env.BASE_URL}atelier/`} className="footer-link focus-ring">Atelier seul</a>
          <button type="button" onClick={onAbout} className="footer-link focus-ring">À propos</button>
          <button type="button" onClick={toTop} className="footer-top focus-ring"><ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />Haut de page</button>
        </nav>
      </div>

      <div ref={word} className="footer-wordmark" onPointerMove={light} aria-hidden="true">
        <span>Business Analyst</span><span>Studio</span>
      </div>
    </footer>
  );
}
