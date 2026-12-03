import React, { useEffect, useRef, useState } from 'react';

export default function SceneViewport({kind,model,selected,onSelect,onHover,reduced,onError,controller}) {
  const host=useRef(null),scene=useRef(null),latest=useRef({model,onSelect,onHover,onError,reduced});
  latest.current={model,onSelect,onHover,onError,reduced};
  const [status,setStatus]=useState('En attente du rendu…');
  useEffect(()=>{
    let cancelled=false,started=false;
    const observer=new IntersectionObserver(async ([e])=>{
      if(!e.isIntersecting||started)return;
      started=true;observer.disconnect();setStatus('Chargement de la scène 3D…');
      try{
        const {createScene,loadTemplates}=await import('./sceneFactory.js');
        // Blender towers are an enhancement: if a .glb is missing, keep the procedural towers.
        const templates=kind==='city'?await loadTemplates().catch(()=>null):null;
        if(cancelled)return;
        scene.current=createScene(host.current,kind,latest.current.model,{
          select:id=>latest.current.onSelect(id),hover:id=>latest.current.onHover(id),
          error:message=>latest.current.onError(message),
        },latest.current.reduced,templates);
        host.current.dataset.geometry=kind==='city'?(templates?(templates[0].widthScale?'smooth-towers':'blender-glb'):'procedural-towers'):'procedural-network';
        controller.current=scene.current;scene.current.select(selected);setStatus('');
      }catch(error){if(!cancelled){setStatus('');latest.current.onError('La 3D est indisponible sur ce navigateur. Le tableau conserve toutes les valeurs.');}}
    },{rootMargin:'100px'});
    observer.observe(host.current);
    return ()=>{cancelled=true;observer.disconnect();scene.current?.dispose();scene.current=null;controller.current=null;};
  },[kind]);
  useEffect(()=>scene.current?.update(model),[model]);
  useEffect(()=>scene.current?.select(selected),[selected]);
  useEffect(()=>scene.current?.setReduced(reduced),[reduced]);
  return <div className={`scene-viewport ${kind}`} ref={host} data-testid="scene-viewport" data-scene={kind}>
    {status ? <span className="scene-loading" role="status">{status}</span> : null}
  </div>;
}
