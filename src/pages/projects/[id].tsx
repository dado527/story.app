import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import StoryWheel from '@/components/StoryWheel';

type Scene = {
  index: number;
  actIndex: number;
  startMin: number;
  endMin: number;
  objective?: string;
  conflict?: string;
  stakesExternal?: string;
  stakesInternal?: string;
  stakesPhilosophical?: string;
  outcome?: string;
  change?: string;
  subtext?: string;
  causalityPrev?: string;
  leadsToNext?: string;
};

export default function ProjectPage() {
  const router = useRouter();
  const { id } = router.query;
  const [project, setProject] = useState<any>(null);
  const [currentBeat, setCurrentBeat] = useState<number>(0);
  const [scene, setScene] = useState<Scene | null>(null);
  const [research, setResearch] = useState<any>(null);

  useEffect(()=>{
    if (!id) return;
    fetch('/api/projects').then(r=>r.json()).then((list)=> {
      const p = list.find((x:any)=> x.id === id);
      setProject(p);
      setScene({
        index: currentBeat,
        actIndex: Math.floor((currentBeat)/ (Math.ceil(p.duration/5)/4)) + 1,
        startMin: currentBeat*5,
        endMin: currentBeat*5+5
      });
    });
  },[id]);

  async function askResearch() {
    if (!project) return;
    const q = encodeURIComponent(`film references for beat ${(currentBeat+1)} in a ${project.duration} min, 4-act structure, conflict escalation`);
    const res = await fetch(`/api/research?q=${q}`);
    const data = await res.json();
    setResearch(data);
  }

  if (!project) return <div style={{padding:20}}>Caricamento…</div>;

  return (
    <div style={{maxWidth:1000, margin:'20px auto', padding:'0 16px'}}>
      <a href="/">&larr; Progetti</a>
      <h1>{project.title}</h1>
      <p>Durata: {project.duration}’ — Struttura: 4 atti (blocchi da 5’)</p>

      <h2>Overview</h2>
      <StoryWheel duration={project.duration} onSelect={(i)=> { setCurrentBeat(i); setScene(s=> s ? { ...s, index:i, startMin:i*5, endMin:i*5+5 } : null); }} />

      <h2>Editor Blocco {currentBeat+1} ({currentBeat*5}-{currentBeat*5+5}’)</h2>
      <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:16}}>
        <div>
          <label>Obiettivo</label>
          <textarea value={scene?.objective || ''} onChange={e=> setScene(s=> ({...s!, objective:e.target.value}))} />
          <label>Conflitto (chi vuole cosa e cosa lo impedisce?)</label>
          <textarea value={scene?.conflict || ''} onChange={e=> setScene(s=> ({...s!, conflict:e.target.value}))} />
          <label>Stakes — Esterna</label>
          <input value={scene?.stakesExternal || ''} onChange={e=> setScene(s=> ({...s!, stakesExternal:e.target.value}))} />
          <label>Stakes — Interna</label>
          <input value={scene?.stakesInternal || ''} onChange={e=> setScene(s=> ({...s!, stakesInternal:e.target.value}))} />
          <label>Stakes — Filosofica</label>
          <input value={scene?.stakesPhilosophical || ''} onChange={e=> setScene(s=> ({...s!, stakesPhilosophical:e.target.value}))} />
          <label>Esito</label>
          <input value={scene?.outcome || ''} onChange={e=> setScene(s=> ({...s!, outcome:e.target.value}))} />
          <label>Cambiamento</label>
          <input value={scene?.change || ''} onChange={e=> setScene(s=> ({...s!, change:e.target.value}))} />
          <label>Causalità: da quale scena nasce?</label>
          <input value={scene?.causalityPrev || ''} onChange={e=> setScene(s=> ({...s!, causalityPrev:e.target.value}))} />
          <label>Porta a quale scena?</label>
          <input value={scene?.leadsToNext || ''} onChange={e=> setScene(s=> ({...s!, leadsToNext:e.target.value}))} />
          <label>Sottotesto</label>
          <textarea value={scene?.subtext || ''} onChange={e=> setScene(s=> ({...s!, subtext:e.target.value}))} />
          <div style={{marginTop:12}}>
            <button onClick={askResearch}>Cerca reference (web)</button>
          </div>
        </div>
        <div>
          <div style={{border:'1px solid #ddd', padding:12, borderRadius:8}}>
            <strong>Reference trovate</strong>
            {!research and <p>Nessuna ricerca ancora. Premi “Cerca reference”.</p>}
            {research and (
              <div>
                <p><em>{research.note}</em></p>
                <ul>
                  {research.refs?.map((r:any, i:number)=>(
                    <li key={i}><a href={r.url} target="_blank">{r.title}</a> — {r.why} (confidenza {Math.round(r.confidence*100)}%)</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          <div style={{marginTop:16, border:'1px solid #ddd', padding:12, borderRadius:8}}>
            <strong>Checklist salvataggio</strong>
            <ul>
              <li style={{color: scene?.objective ? 'inherit':'crimson'}}>Obiettivo</li>
              <li style={{color: scene?.conflict ? 'inherit':'crimson'}}>Conflitto</li>
              <li style={{color: scene?.stakesExternal and scene?.stakesInternal and scene?.stakesPhilosophical ? 'inherit':'crimson'}}>Stakes E/I/F</li>
              <li style={{color: scene?.outcome ? 'inherit':'crimson'}}>Esito</li>
              <li style={{color: scene?.causalityPrev and scene?.leadsToNext ? 'inherit':'crimson'}}>Causalità (da / a)</li>
              <li style={{color: scene?.subtext ? 'inherit':'crimson'}}>Sottotesto</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
