import React, { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { PAGES, hrefOf } from "@/lib/router";
import { PILOT, generatePilotData } from "@/data/cases/sinistresPilote";
import { computePilotKpis } from "@/lib/pilotKpis";

const calm = () => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = () => typeof matchMedia !== "undefined" && matchMedia("(pointer: fine)").matches;
const nf = v => v.toLocaleString("fr-FR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

/** Pilot figures shown in the headers (same calculation as the dashboard). */
export function usePilotStatus() {
  return useMemo(() => {
    const k = computePilotKpis(generatePilotData(), PILOT);
    return { verdict: k.verdictShort, verdictLabel: k.verdictLabel, kpi06: `${nf(k.windows.pilote.fin.kpi06)} %` };
  }, []);
}

/**
 * The header's lower edge lights up under the pointer, like the footer's giant wordmark.
 * Sets --gx (pointer x in px) and data-glow on the element; fine pointers and full motion only.
 */
export function useEdgeGlow() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !fine() || calm()) return undefined;
    let frame = 0, x = 0;
    const paint = () => { frame = 0; el.style.setProperty("--gx", `${x}px`); };
    const move = e => { x = e.clientX - el.getBoundingClientRect().left; el.dataset.glow = "true"; if (!frame) frame = requestAnimationFrame(paint); };
    const leave = () => { delete el.dataset.glow; };
    el.addEventListener("pointermove", move, { passive: true });
    el.addEventListener("pointerleave", leave);
    return () => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); cancelAnimationFrame(frame); };
  }, []);
  return ref;
}

/** A ghost pill that follows the hovered or focused link of a group (CSS vars --hx / --hw). */
function useHoverPill() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const to = target => {
      const a = target?.closest?.("a");
      if (!a || !el.contains(a)) return;
      el.style.setProperty("--hx", `${a.offsetLeft}px`);
      el.style.setProperty("--hw", `${a.offsetWidth}px`);
      if (!el.dataset.hover) {
        // First entry: appear in place, then slide between links.
        el.dataset.hover = "enter";
        requestAnimationFrame(() => { if (el.dataset.hover) el.dataset.hover = "on"; });
      }
    };
    const over = e => to(e.target);
    const out = () => { if (!el.contains(document.activeElement)) delete el.dataset.hover; };
    el.addEventListener("pointerover", over);
    el.addEventListener("focusin", over);
    el.addEventListener("pointerleave", out);
    el.addEventListener("focusout", () => requestAnimationFrame(out));
    return () => { el.removeEventListener("pointerover", over); el.removeEventListener("focusin", over); el.removeEventListener("pointerleave", out); };
  }, []);
  return ref;
}

/** Landing header: a capsule that tightens once the page scrolls, lit along its edge, with the pilot's live verdict. */
export function LandingHeader() {
  const status = usePilotStatus();
  const glow = useEdgeGlow();
  const links = useHoverPill();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let frame = 0;
    const check = () => { frame = 0; setScrolled(scrollY > 24); };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(check); };
    check();
    addEventListener("scroll", onScroll, { passive: true });
    return () => { removeEventListener("scroll", onScroll); cancelAnimationFrame(frame); };
  }, []);

  return (
    <header className="landing-nav" data-scrolled={scrolled ? "true" : "false"}>
      <div ref={glow} className="nav-capsule">
        <a href={hrefOf("home")} className="brand focus-ring" aria-label="Business Analyst Studio, accueil">
          <span className="brand-mark" aria-hidden="true">BA</span>
          <span className="brand-word">studio.ba<span className="caret" aria-hidden="true" /></span>
        </a>
        <nav ref={links} aria-label="Parties du cas" className="landing-links">
          {PAGES.map(p => (
            <a key={p.route} href={hrefOf(p.route)} className="focus-ring"><span className="link-num">{p.num}</span>{p.name}</a>
          ))}
        </nav>
        <a href={hrefOf("pilotage")} className="verdict-chip focus-ring" aria-label={`Décision du pilote : ${status.verdictLabel}, ${status.kpi06} du temps libéré réaffecté`}>
          <span className="live-dot" aria-hidden="true" />
          <span className="verdict-chip-label">{status.verdict}</span>
          <span className="verdict-chip-value">{status.kpi06} réaffecté</span>
        </a>
        <a href={hrefOf("cas")} className="btn btn-primary btn-sm focus-ring">Ouvrir le cas<ArrowRight className="w-4 h-4" aria-hidden="true" /></a>
        <span className="edge-glow" aria-hidden="true" />
      </div>
    </header>
  );
}

/**
 * Application breadcrumb written as a shell prompt: ba@studio:~/sinistres/<page>$
 * The page segment types itself in on every page change.
 */
export function TermPath({ page }) {
  return (
    <nav aria-label="Fil d'Ariane" className="term-path">
      <span className="term-user" aria-hidden="true">ba@studio</span>
      <span className="term-sep" aria-hidden="true">:</span>
      <a href={hrefOf("home")} className="focus-ring" aria-label="Accueil">~</a>
      <span className="term-sep" aria-hidden="true">/</span>
      <a href={hrefOf("cas")} className="focus-ring">sinistres</a>
      <span className="term-sep" aria-hidden="true">/</span>
      <span key={page.route} aria-current="page" className="term-page" style={{ "--n": page.route.length }}>{page.route}</span>
      <span className="term-prompt" aria-hidden="true">$</span>
      <span className="term-caret" aria-hidden="true" />
    </nav>
  );
}

/** tmux-like status line: decision, measured KPI-06, data notice. */
export function StatusLine() {
  const status = usePilotStatus();
  return (
    <div className="status-line">
      <a href={hrefOf("pilotage")} className="status-seg is-verdict focus-ring" aria-label={`Décision du pilote : ${status.verdictLabel}`}>
        <span className="live-dot" aria-hidden="true" />{status.verdict}
      </a>
      <span className="status-seg is-kpi">Temps réaffecté <b>{status.kpi06}</b></span>
      <span data-testid="compliance-badge-header" className="status-seg is-note">Cas fictif · Données simulées</span>
    </div>
  );
}
