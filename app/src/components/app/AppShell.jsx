import React, { useRef } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, BarChart3, BookOpen, Box, ExternalLink, FileSearch, HelpCircle, RotateCcw } from "lucide-react";
import { PAGES, hrefOf } from "@/lib/router";
import { useSlidingPill } from "@/lib/useSlidingPill";
import { AboutDialog, ScrollProgress } from "@/components/common/NavigationAndModals";
import "./app.css";

const ICONS = { cas: BookOpen, atelier: Box, pilotage: BarChart3, detail: FileSearch };
const REPO = "https://github.com/christopherfordant/business-analyst-studio";
const PDF = `${REPO}/blob/main/docs/cas-sinistres/synthese-ba.pdf`;

function Brand() {
  return (
    <a href={hrefOf("home")} className="brand focus-ring" aria-label="Business Analyst Studio, accueil">
      <span className="brand-mark" aria-hidden="true">BA</span>
      <span className="brand-word">studio.ba<span className="caret" aria-hidden="true" /></span>
    </a>
  );
}

/** Application frame (DEC-036): sidebar of the four pages, top bar, page content, previous / next pager. */
export function AppShell({ route, verdict, onReset, isAboutOpen, setIsAboutOpen, children }) {
  const side = useRef(null);
  const tabs = useRef(null);
  useSlidingPill(side, route);
  useSlidingPill(tabs, route);
  const index = PAGES.findIndex(p => p.route === route);
  const page = PAGES[index];
  const prev = PAGES[index - 1];
  const next = PAGES[index + 1];

  return (
    <div className="app-shell" data-testid="journey">
      <a href="#main" className="skip-link" onClick={e => { e.preventDefault(); document.getElementById("main")?.focus(); }}>Aller au contenu</a>

      <aside className="app-sidebar" aria-label="Navigation du cas">
        <Brand />
        <div className="side-case">
          <span className="side-case-label">Cas</span>
          <span className="side-case-name">Sinistres habitation simples</span>
          <span className="side-case-tag">Fictif</span>
        </div>
        <nav ref={side} aria-label="Parcours" className="side-nav pill-track">
          {PAGES.map(p => {
            const Icon = ICONS[p.route];
            return (
              <a key={p.route} href={hrefOf(p.route)} data-testid={`nav-${p.id}`} aria-label={p.label} aria-current={route === p.route ? "true" : undefined} className="focus-ring">
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="side-nav-text">
                  <span className="side-nav-name"><span className="step-num">{p.num}</span> {p.name}</span>
                  <span className="side-nav-hint">{p.hint}</span>
                </span>
              </a>
            );
          })}
        </nav>
        <div className="side-status" aria-label={`Décision calculée : ${verdict}`}>
          <span className="side-status-label"><span className="live-dot" aria-hidden="true" />Décision calculée</span>
          <span className="side-status-value">{verdict}</span>
          <span className="side-status-note">Pilote de 6 mois, données fictives</span>
        </div>
        <div className="side-links">
          <a href={PDF} target="_blank" rel="noreferrer" className="focus-ring">Synthèse PDF<ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" /></a>
          <a href={REPO} target="_blank" rel="noreferrer" className="focus-ring">Code sur GitHub<ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" /></a>
          <a href={`${import.meta.env.BASE_URL}atelier/`} data-testid="open-standalone-atelier" className="focus-ring">Atelier seul<ExternalLink className="w-3.5 h-3.5" aria-hidden="true" /></a>
        </div>
      </aside>

      <div className="app-main">
        <header data-testid="persistent-header" className="app-topbar">
          <div className="app-topbar-row">
            <div className="app-topbar-brand"><Brand /></div>
            <nav aria-label="Fil d'Ariane" className="crumbs">
              <a href={hrefOf("home")} className="focus-ring">Accueil</a>
              <span aria-hidden="true">/</span>
              <span>Cas sinistres</span>
              <span aria-hidden="true">/</span>
              <span aria-current="page" className="crumbs-current">{page?.name}</span>
            </nav>
            <div className="app-topbar-actions">
              <span data-testid="compliance-badge-header" className="live-badge">Cas fictif · Données simulées</span>
              <button type="button" data-testid="header-sim-reset-btn" onClick={onReset} className="topbar-btn focus-ring" title="Réinitialiser les paramètres du scénario">
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" /><span className="topbar-btn-label">Réinitialiser</span>
              </button>
              <button type="button" data-testid="modal-about-trigger" onClick={() => setIsAboutOpen(true)} aria-label="À propos du projet" className="topbar-btn focus-ring">
                <HelpCircle className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
          <div className="app-tabs">
            <nav ref={tabs} aria-label="Parcours (mobile)" className="pill-track">
              {PAGES.map(p => (
                <a key={p.route} href={hrefOf(p.route)} data-testid={`mobile-nav-${p.id}`} aria-label={p.label} aria-current={route === p.route ? "true" : undefined} className="focus-ring">
                  <span className="step-num">{p.num}</span> {p.name}
                </a>
              ))}
            </nav>
          </div>
          <ScrollProgress />
        </header>

        <main id="main" tabIndex={-1} className="app-content">
          {children}
          <nav className="pager" aria-label="Pages précédente et suivante">
            {prev ? (
              <a href={hrefOf(prev.route)} className="pager-link focus-ring">
                <span className="pager-dir"><ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />Précédent</span>
                <span className="pager-name"><span className="step-num">{prev.num}</span> {prev.name}</span>
              </a>
            ) : <span />}
            {next ? (
              <a href={hrefOf(next.route)} className="pager-link is-next focus-ring">
                <span className="pager-dir">Suivant<ArrowRight className="w-3.5 h-3.5" aria-hidden="true" /></span>
                <span className="pager-name"><span className="step-num">{next.num}</span> {next.name}</span>
              </a>
            ) : (
              <a href={hrefOf("home")} className="pager-link is-next focus-ring">
                <span className="pager-dir">Retour<ArrowRight className="w-3.5 h-3.5" aria-hidden="true" /></span>
                <span className="pager-name">Accueil</span>
              </a>
            )}
          </nav>
        </main>
        <footer className="app-footer">
          <span>Business Analyst Studio · portfolio de Christopher Fordant</span>
          <span>Cas fictif d'assurance · données et formules simulées · licence MIT</span>
        </footer>
      </div>
      <AboutDialog isOpen={isAboutOpen} onClose={() => setIsAboutOpen(false)} />
    </div>
  );
}

/** Same header on every page: title, one-sentence purpose, optional key facts on the right (the sidebar shows the step). */
export function PageHeader({ title, titleId, lead, aside }) {
  return (
    <header className="page-head">
      <div className="page-head-text">
        <h1 id={titleId} className="page-title">{title}</h1>
        {lead && <p className="page-lead">{lead}</p>}
      </div>
      {aside && <div className="page-head-aside">{aside}</div>}
    </header>
  );
}

/** A titled block inside a page: heading and short explanation on the left, optional action on the right. */
export function PageSection({ id, title, intro, action, children, testid }) {
  return (
    <section className="page-section" aria-labelledby={id ? `${id}-title` : undefined} id={id} data-testid={testid}>
      <div className="section-head">
        <div>
          <h2 id={id ? `${id}-title` : undefined} className="section-title">{title}</h2>
          {intro && <p className="section-intro">{intro}</p>}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

export function Stat({ value, label, tone, testid }) {
  return (
    <div className={`stat ${tone ? `is-${tone}` : ""}`} data-testid={testid}>
      <span className="stat-value">{value}</span>
      <span className="stat-label">{label}</span>
    </div>
  );
}
