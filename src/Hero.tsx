import {useEffect,useRef,useState} from 'react';
import {storyProgress,heroFrame,approach,clamp} from './experience/motion.ts';
const chapters=[
 {kicker:'CHROMAART / IDENTIDADE VISUAL',title:'Dê forma à essência de uma marca!',text:'Organize conceitos, cores, tipografia e aplicações em um manual visual.'},
 {kicker:'01 / CONCEITO',title:'Uma identidade começa com intenção.',text:'Defina a personalidade e o posicionamento que orientam as escolhas visuais.'},
 {kicker:'02 / SISTEMA VISUAL',title:'Cada elemento encontra seu equilíbrio.',text:'Documente a paleta cromática, as famílias tipográficas e as assinaturas da marca.'},
 {kicker:'03 / CONSISTÊNCIA',title:'Da identidade à aplicação.',text:'Reúna as diretrizes e exporte um manual de marca para compartilhar.'}
];
export function Hero({onStart,onGuide,onHistory}:{onStart:()=>void;onGuide:()=>void;onHistory:()=>void}){
 const ref=useRef<HTMLDivElement>(null),stage=useRef<HTMLDivElement>(null),bridge=useRef<HTMLDivElement>(null);
 const [systemReduced,setSystemReduced]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches),[manual,setManual]=useState(false);
 const reduced=systemReduced||manual;
 useEffect(()=>{const mq=matchMedia('(prefers-reduced-motion: reduce)'),change=()=>setSystemReduced(mq.matches);mq.addEventListener('change',change);return()=>mq.removeEventListener('change',change)},[]);
 useEffect(()=>{
  const el=ref.current,viewport=stage.current;if(!el||!viewport)return;
  const layers=Array.from(el.querySelectorAll<HTMLElement>('[data-cl-chapter]'));
  let pending=0,displayed=0,target=0,departure=0,lastTime=0,lastChapter=-1,visible=true,dirty=true;
  const previous=new Map<string,string>();
  const write=(key:string,value:number)=>{const next=value.toFixed(4);if(previous.get(key)!==next){el.style.setProperty('--cl-'+key,next);previous.set(key,next)}};
  const apply=(p:number)=>{
   const f=heroFrame(p,departure);
   const values:Record<string,number>={progress:f.p,'mark-side':f.side,'mark-down':f.down,'mark-scale':f.scale,'mark-rotation':f.rotation,'mark-tilt':f.tilt,'mark-depth':f.depth,'stage-exit':f.exit};
   f.opacity.forEach((a,i)=>{values['alpha-'+i]=a;values['y-'+i]=f.y[i];values['blur-'+i]=a>0&&a<1?4*(1-a):0});
   Object.entries(values).forEach(([k,v])=>write(k,v));
   if(lastChapter!==f.chapter){layers.forEach((layer,i)=>{layer.inert=i!==f.chapter;layer.setAttribute('aria-hidden',String(i!==f.chapter))});el.dataset.chapter=String(f.chapter+1);lastChapter=f.chapter;}
  };
  const tick=(now:number)=>{pending=0;if(!visible||reduced)return;
   if(dirty){const b=el.getBoundingClientRect(),h=viewport.offsetHeight;target=storyProgress(b.top,b.height,h);departure=clamp((h-b.bottom)/Math.max(1,h));dirty=false;}
   displayed=approach(displayed,target,Math.min(64,Math.max(16,now-lastTime)));lastTime=now;apply(displayed);
   if(displayed!==target)pending=requestAnimationFrame(tick);
  };
  const schedule=()=>{dirty=true;if(reduced||!visible||pending)return;lastTime=performance.now();pending=requestAnimationFrame(tick)};
  apply(0);if(reduced)return;
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(!visible&&pending){cancelAnimationFrame(pending);pending=0;}if(visible)schedule();});observer.observe(el);
  const resize=new ResizeObserver(schedule);resize.observe(viewport);
  addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule,{passive:true});schedule();
  return()=>{removeEventListener('scroll',schedule);removeEventListener('resize',schedule);observer.disconnect();resize.disconnect();if(pending)cancelAnimationFrame(pending)};
 },[reduced]);
 const skip=()=>bridge.current?.scrollIntoView({behavior:'instant',block:'start'});
 const nextScene=()=>{const el=ref.current,h=stage.current?.getBoundingClientRect().height;if(!el||!h)return;if(reduced){skip();return}const b=el.getBoundingClientRect(),p=storyProgress(b.top,b.height,h);if(p>=.999){skip();return}window.scrollTo({top:window.scrollY+Math.max(120,window.innerHeight*.36),behavior:'smooth'})};
 return <div className="cl-home"><div className="cl-story" ref={ref} data-reduced={reduced} data-chapter="1" role="group" aria-label="Experiência de abertura CHROMAART">
 <div className="cl-stage" ref={stage}>
 <div className="cl-environment" aria-hidden="true">
  <div className="cl-glow"/>
  <div className="cl-marginalia cl-marginalia-left"><svg viewBox="0 0 110 84"><rect x="26" y="15" width="58" height="54"/><circle cx="55" cy="42" r="20"/><path d="M18 42H92M55 7V77M35 15V69M75 15V69" strokeDasharray="2 3"/></svg></div>
  <div className="cl-marginalia cl-marginalia-right"><svg viewBox="0 0 132 84"><rect x="24" y="16" width="22" height="46" rx="2"/><rect x="49" y="16" width="22" height="46" rx="2"/><rect x="74" y="16" width="22" height="46" rx="2"/><path d="M24 69H96M30 54H40M55 54H65M80 54H90"/></svg></div>
 </div>
 <div className="cl-visual" aria-hidden="true"><div className="cl-mark-position"><div className="cl-mark-arrival"><div className="cl-mark-turn"><img src={`${import.meta.env.BASE_URL}chromaart.svg`} alt=""/></div></div></div>
  <div className="cl-rail cl-rail-understand"><div className="ca-layer"><div className="ca-caption">01 / CONSTRUÇÃO DA MARCA</div><div className="ca-construction"><svg viewBox="0 0 160 100"><g fill="none" stroke="currentColor" strokeWidth=".8" opacity=".5"><rect x="12" y="9" width="136" height="82"/><path d="M12 50H148M80 9V91M34 9V91M126 9V91" strokeDasharray="3 3"/><circle cx="80" cy="50" r="34"/></g></svg><img src={`${import.meta.env.BASE_URL}chromaart.svg`} alt=""/></div><div className="ca-caption">Proporção · área de proteção</div></div></div>
  <div className="cl-rail cl-rail-compose"><div className="ca-layer"><div className="ca-caption">02 / SISTEMA VISUAL</div><div className="ca-hero-palette">{['#242424','#B0A69A','#DDD9CF','#F6F6F4'].map(h=><div key={h}><i style={{background:h}}/><small>{h}</small></div>)}</div><div className="ca-specimen"><strong>Aa</strong><span>Inter<br/>Regular / Bold</span></div></div></div>
  <div className="cl-rail cl-rail-action"><div className="ca-layer"><div className="ca-caption">03 / DIRETRIZES DA MARCA</div><div className="ca-manual-spread"><div><img src={`${import.meta.env.BASE_URL}chromaart.svg`} alt=""/><strong>MANUAL<br/>DE MARCA</strong><small>01 — Identidade</small></div><div><span>02 — Aplicações</span><div className="ca-mini-apps"><i/><i/><i/></div><small>Assinatura · contraste</small></div></div></div></div>
 </div>
 <div className="cl-chapters">{chapters.map((c,i)=><div className={'cl-chapter cl-chapter-'+i} key={c.kicker} data-cl-chapter={i} inert={i!==0} aria-hidden={i!==0}><span className="cl-kicker">{c.kicker}</span>{i===0?<h1 tabIndex={-1}>{c.title}</h1>:<h2>{c.title}</h2>}<p>{c.text}</p>{i===0&&<div className="cl-hero-actions"><button className="primary cl-create-anchor" onClick={onStart}>Criar manual ↗</button><button onClick={onHistory}>Meus manuais</button></div>}{i===3&&<div className="cl-hero-actions"><button className="primary" onClick={onGuide}>Explorar o guia ↗</button></div>}</div>)}</div>
 <div className="cl-stage-footer"><button onClick={nextScene}>Explorar a experiência ↓</button><button onClick={skip}>Ir ao espaço de trabalho</button></div>
 {!systemReduced&&<button className="cl-motion-choice" onClick={()=>setManual(v=>!v)} aria-pressed={manual}>{manual?'Ativar animações':'Reduzir movimento'}</button>}
 </div></div><div className="cl-bridge" data-reveal="" ref={bridge}><span className="cl-kicker">SEU ESPAÇO DE TRABALHO</span><h2>Da essência à expressão.</h2><p>Seus sistemas visuais e diretrizes em um só lugar.</p></div></div>;
}
