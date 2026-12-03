import React, { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { buildVisualModel, explainScenario, formatMetric } from '../../lib/visualModel.js';
import { paramMeta } from '../../lib/atelierContract.js';
import './atelier3d.css';
const SceneViewport=lazy(()=>import('./SceneViewport.jsx'));

// Reusable atelier: every case-specific text comes from caseData (atelier-case/1, src/lib/atelierContract.js).
export function AtelierVisualizations({caseData,params,results,onParamChange,onReset}) {
  const model=useMemo(()=>buildVisualModel(params,results,caseData),[params,results,caseData]);
  const scenario=useMemo(()=>explainScenario(params,results),[params,results]);
  const shownScale=useRef(model.scale),[scaleNotice,setScaleNotice]=useState(''); // temporary message when the € scale changes rung (q15-4)
  useEffect(()=>{const before=shownScale.current;if(before===model.scale)return;shownScale.current=model.scale;
    const ratio=new Intl.NumberFormat('fr-FR',{maximumFractionDigits:2}).format(model.scale/before);
    setScaleNotice(`Échelle ajustée de ± ${formatMetric(before,'€')} à ± ${formatMetric(model.scale,'€')} (×${ratio}) : les tours ${model.scale>before?'rétrécissent':'grandissent'} d'autant ; comparez les valeurs en euros, pas les hauteurs avant / après.`);
    const t=setTimeout(()=>setScaleNotice(''),6000);return()=>clearTimeout(t);},[model.scale]);
  const [kind,setKind]=useState('city'),[selected,setSelected]=useState('net-12'),[hovered,setHovered]=useState(null);
  const [lite,setLite]=useState(false),[error,setError]=useState(''),[forcedReduced,setForcedReduced]=useState(false);
  const [systemReduced,setSystemReduced]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [showData,setShowData]=useState(false);
  const controller=useRef(null);
  useEffect(()=>{const q=matchMedia('(prefers-reduced-motion: reduce)'),change=e=>setSystemReduced(e.matches);q.addEventListener('change',change);return()=>q.removeEventListener('change',change);},[]);
  const items=kind==='city'?model.buildings:model.nodes;
  const chosen=items.find(n=>n.id===selected)||items[items.length-1];
  const detail=items.find(n=>n.id===hovered)||chosen;
  const reduced=systemReduced||forcedReduced;
  const chooseKind=value=>{setKind(value);setSelected(value==='city'?`net-${params.horizon}`:'net');setHovered(null);};
  function failure(message){setError(message);setLite(true);}
  return <section className="atelier-3d" aria-label="Observatoire 3D des statistiques" data-testid="atelier-3d" data-motion={reduced?'reduced':'animated'}>
    <header className="observatory-heading">
      <div><p className="eyebrow"><span className="live-dot"/> DONNÉES LIÉES · {caseData.shortTitle.toUpperCase()}{caseData.fictional?' · CAS FICTIF':''}</p><h2>Voir les chiffres prendre forme<span>.</span></h2>
      <p className="intro">Deux perspectives, les mêmes hypothèses. Explorez votre scénario en volume.</p></div>
      <span className="scene-stamp">OBSERVATOIRE<br/><b>3D / 01—02</b></span>
    </header>
    <div className="observatory-toolbar">
      <div className="scene-tabs" role="tablist" aria-label="Visualisation">
        <button role="tab" aria-selected={kind==='city'} aria-controls="observatory-panel" id="city-tab" onClick={()=>chooseKind('city')} data-testid="scene-city-tab">01 <span>Ville de données</span></button>
        <button role="tab" aria-selected={kind==='network'} aria-controls="observatory-panel" id="network-tab" onClick={()=>chooseKind('network')} data-testid="scene-network-tab">02 <span>Réseau des formules</span></button>
      </div>
      <label className="lite-toggle"><input type="checkbox" checked={lite} onChange={e=>{setLite(e.target.checked);if(!e.target.checked)setError('');}} data-testid="scene-lite-toggle"/> Vue légère</label>
    </div>
    <div className="observatory-grid" id="observatory-panel" role="tabpanel" aria-labelledby={kind==='city'?'city-tab':'network-tab'}>
      <div className="scene-stage">
        <div className="scene-topline"><span>{kind==='city'?'PROJECTION MENSUELLE / EUR':'DÉPENDANCES ARITHMÉTIQUES / 15 NŒUDS'}</span><b>HORIZON {params.horizon} M</b></div>
        <ul className={`scene-legend${kind==='city'&&!lite?' is-overlay':''}`} aria-label="Légende" data-testid="scene-legend">{(kind==='city'?[
          ['orange','▲','Capacité valorisée cumulée',' (rang arrière)'],['cyan','▲','Cumul net',' (rang avant)'],['coral','▼','Valeur négative',' (sous le plan zéro, sommet corail)'],['zero','▬','Plan zéro : 0 €',' (même échelle pour les 2 séries)'],
        ]:[['cyan','●','Valeur ≥ 0',''],['coral','●','Valeur < 0',''],['muted','●','Non défini','']]).map(([c,s,t,d])=><li key={t}><i className={c} aria-hidden="true">{s}</i><span>{t}<small>{d}</small></span></li>)}</ul>
        {error&&<p className="scene-error" role="status">{error}</p>}
        {!lite?<Suspense fallback={<div className="scene-viewport scene-loading">Chargement…</div>}>
          <SceneViewport kind={kind} model={model} selected={chosen?.id} onSelect={setSelected} onHover={setHovered} reduced={reduced} onError={failure} controller={controller}/>
        </Suspense>:<div className="lite-chart" data-testid="scene-lite-chart"><h3>{kind==='city'?'Projection en euros':'Indicateurs du modèle'}</h3>
          <p>Les mêmes valeurs, sans rendu graphique 3D.</p>
          {items.map(item=><button key={item.id} className="lite-row" onClick={()=>setSelected(item.id)} onFocus={()=>setHovered(item.id)} onBlur={()=>setHovered(null)}>
            <span>{item.label}</span><strong>{formatMetric(item.value,item.unit)}</strong>
          </button>)}
        </div>}
        {!lite&&<div className="camera-controls" aria-label="Contrôles de caméra">
          {[["left","↶","Tourner à gauche"],["right","↷","Tourner à droite"],["in","+","Zoom avant"],["out","−","Zoom arrière"],["reset","⌂","Vue initiale"]].map(([a,s,l])=><button type="button" key={a} aria-label={l} title={l} onClick={()=>controller.current?.camera(a)}>{s}</button>)}
          <button type="button" aria-label="Agrandir la scène" title="Agrandir la scène" onClick={e=>{const stage=e.currentTarget.closest('.scene-stage');if(document.fullscreenElement)document.exitFullscreen();else stage.requestFullscreen?.().catch(()=>{});}}>⛶</button>
        </div>}
        <p className="scene-scale" data-testid="scene-scale" data-scale={model.scale}>{kind==='city'?`Échelle commune linéaire : ± ${formatMetric(model.scale,'€')} · zéro = grille dorée · négatifs sous le plan zéro : tour assombrie, toit et mât corail · décor sans données : globe, socle, petits immeubles, cubes, particules.`:'Taille = magnitude / référence propre à chaque indicateur (plafonnée). Unités distinctes : tailles non comparables. Liens = entrées de formules, sans mesure de causalité.'}</p>
        <p className="scene-scale scene-scale-notice" role="status" data-testid="scene-scale-notice">{kind==='city'?scaleNotice:''}</p>
        {kind==='city'&&<p className="scene-scale scene-net-note" data-testid="scene-net-note">{scenario.text}</p>}
        {kind==='city'&&scenario.notes.length>0&&<p className="scene-scale scene-interactions" data-testid="scene-interactions">{scenario.notes.join(' ')}</p>}
      </div>
      <aside className="scene-inspector" aria-label="Informations de l’objet et critères">
        <p className="eyebrow">INSPECTEUR / {kind==='city'?'BÂTIMENT':'NŒUD'}</p>
        <div className="metric-detail" data-testid="scene-detail" data-object-id={detail?.id} data-sign={detail?.value==null?'undefined':detail.value<0?'negative':'positive'}>
          <h3>{detail?.label}</h3><output data-testid="scene-detail-value">{formatMetric(detail?.value,detail?.unit)}</output>
          <p>{kind==='city'?(detail?.series==='capacity'?'Potentiel de capacité cumulé. Ne représente pas une économie encaissée.':'Projection à taux et volume constants, investissement initial déduit.'):detail?.description}</p>
          {kind==='network'&&<small>Référence de taille : {formatMetric(detail?.reference,detail?.unit)}. {detail?.value==null?'Résultat non défini, sans remplacement par zéro.':''}</small>}
        </div>
        <div className="live-criteria"><p className="eyebrow">FAIRE VARIER LE SCÉNARIO</p>
          {['volume','tempsCible','tauxRealisation','horizon'].map(key=>{const m=paramMeta(caseData,key);return <label key={key}>
            <span>{m.label}<output>{formatMetric(params[key],m.unit)}</output></span>
            <input aria-label={`3D · ${m.label}`} data-testid={`visual-input-${key}`} type="range" min={m.min} max={m.max} step={m.step} value={params[key]} onChange={e=>onParamChange(key,Number(e.target.value))}/>
          </label>;})}
          <button type="button" onClick={onReset} className="reset-scene" data-testid="visual-reset">↺ Réinitialiser les 8 paramètres</button>
        </div>
        <label className="motion-toggle"><input type="checkbox" checked={reduced} disabled={systemReduced} onChange={e=>setForcedReduced(e.target.checked)}/> Réduire les mouvements{systemReduced?' (système)':''}</label>
      </aside>
    </div>
    <div className="object-browser"><label htmlFor="scene-object-select">Sélectionner un {kind==='city'?'bâtiment':'nœud'}</label>
      <select id="scene-object-select" data-testid="scene-object-select" value={chosen?.id} onChange={e=>{setSelected(e.target.value);setHovered(null);}}>
        {items.map(item=><option key={item.id} value={item.id}>{item.label} · {formatMetric(item.value,item.unit)}</option>)}
      </select>
      <button aria-expanded={showData} onClick={()=>setShowData(v=>!v)}>{showData?'Masquer':'Afficher'} toutes les valeurs</button>
    </div>
    {showData&&<div className="scene-data-table"><table><caption>Données sources de la visualisation</caption><thead><tr><th>Élément</th><th>Valeur</th><th>Unité</th></tr></thead><tbody>
      {items.map(item=><tr key={item.id} data-testid={`data-${item.id}`}><th scope="row"><button onClick={()=>{setSelected(item.id);setHovered(null);}}>{item.label}</button></th><td>{item.value==null?'Non défini':new Intl.NumberFormat('fr-FR',{maximumFractionDigits:2}).format(item.value+0)}</td><td>{item.unit}</td></tr>)}
    </tbody></table></div>}
    <p className="observatory-note">Modèle pédagogique · Capacité libérée ≠ économies encaissées. Les 4 autres paramètres et le détail des calculs sont juste en dessous.</p>
  </section>;
}
