"use client";
import {useState} from "react";
import topics from "../lib/cours.json";
import evidence from "../docs/resultats.json";
export default function Page(){
 const [light,setLight]=useState(false),[topic,setTopic]=useState(0),[mode,setMode]=useState("filtre"),[budget,setBudget]=useState("100"),[busy,setBusy]=useState(false),[output,setOutput]=useState(""),[error,setError]=useState("");
 async function run(){
  setBusy(true);setError("");setOutput("");
  try{const r=await fetch("/api/lab?"+new URLSearchParams({mode,budget}));const data=await r.json();if(!r.ok)throw new Error(data.error);setOutput(JSON.stringify(data,null,2));}
  catch(e){setError(e instanceof Error?e.message:"Échec réseau.");}finally{setBusy(false);}
 }
 return <main className={light?"light":""}><header><b>◈ &nbsp; RavenDB Lab</b><nav><a href="/atelier">Atelier</a><a href="#cours">Cours</a><a href="#console">Console</a><button onClick={()=>setLight(!light)}>{light?"Sombre":"Clair"}</button></nav></header>
 <article><section className="hero"><div><small>UNIVERSIAPOLIS &nbsp; / &nbsp; GROUPE 6</small><h1>Le document au cœur de la transaction.</h1><p>Du prix d’un carnet à un transfert de stock, suivez une écriture dans RavenDB.</p><a className="cta" href="#console">Ouvrir la console RQL ↓</a></div><div className="flow"><small>TRANSACTION LOCALE VALIDÉE</small><div><strong>10 → 7</strong><span>Dépôt de départ</span></div><div><strong>0 → 3</strong><span>Dépôt d’arrivée</span></div><p>Une validation · Deux documents</p></div></section>
 <section id="cours"><small>RECHERCHE</small><h2>Les dix rubriques</h2><div className="grid"><div className="menu">{topics.map((t,i)=><button aria-pressed={topic===i} key={t[0]} onClick={()=>setTopic(i)}>{t[0]}</button>)}</div><div className="paper"><small>{topics[topic][0]}</small><h3>{topics[topic][1]}</h3><p>{topics[topic][2]}</p><p>{topics[topic][3]}</p></div></div></section>
 <section id="console"><small>SIMULATION</small><h2>Console RQL</h2><div className="paper"><label>Requête <select value={mode} onChange={e=>{setMode(e.target.value);setOutput("");setError("");}}><option value="filtre">Produits sous un budget</option><option value="catalogue">Catalogue par prix</option><option value="categories">Nombre par catégorie</option></select></label>{mode==="filtre"&&<label>Budget (MAD) <input type="number" min="0" max="10000" value={budget} onChange={e=>{setBudget(e.target.value);setOutput("");}}/></label>}<pre>{evidence[mode as "filtre"].rql}</pre><button disabled={busy} className="cta" onClick={run}>{busy?"Interrogation…":"Exécuter sur RavenDB"}</button><p role="status">{error}</p>{output&&<pre aria-live="polite">{output}</pre>}</div><details><summary>Consulter les résultats enregistrés en laboratoire</summary><pre>{JSON.stringify(evidence,null,2)}</pre></details></section>
 </article><footer>Meryem Laaroussi & Youssef Lehroud · Génie informatique · 2026–2027</footer></main>;
}
