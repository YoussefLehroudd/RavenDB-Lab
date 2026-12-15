"use client";
import {useState} from "react";
type Row={documentId:string,name:string,stock:number};
type Stats={version:string,documents:number,indexes:string[],collections:Record<string,number>};
export default function Explorer({token,select}:{token:string,select:(slug:string)=>void}){
 const [prefix,search]=useState(""),[page,go]=useState(0),[rows,display]=useState<Row[]>([]),[more,next]=useState(false),[message,status]=useState(""),[stats,metrics]=useState<Stats|null>(null),[busy,wait]=useState(false);
 async function load(index:number){
  wait(true);status("");
  try{
   const headers={authorization:"Bearer "+token,"Content-Type":"application/json"};
   const [list,health]=await Promise.all([fetch("/api/operator?mode=liste",{method:"POST",headers,body:JSON.stringify({prefix,page:index})}),fetch("/api/operator?mode=stats",{method:"POST",headers})]);
   if(!list.ok||!health.ok)throw new Error("Accès ou lecture indisponible.");
   const data=await list.json();metrics(await health.json());display(data.rows);next(data.more);go(index);status(data.rows.length?"":"Aucun document pour ce préfixe.");
  }catch(e){status(e instanceof Error?e.message:"Lecture impossible.");}finally{wait(false);}
 }
 return <section><h2>Explorateur</h2><label>Préfixe de l’identifiant <input value={prefix} onChange={e=>{search(e.target.value);next(false);go(0);display([]);}}/></label><button disabled={!token||busy} onClick={()=>load(0)}>Rechercher</button><p role="status">{message}</p>
 {stats&&<div className="paper"><small>RAVENDB {stats.version}</small><p>{stats.documents} documents · {stats.indexes.length} index</p>{Object.entries(stats.collections).map(([c,n])=><div className="bar" key={c}><span>{c}</span><meter min="0" max={Math.max(stats.documents,1)} value={n}/><b>{n}</b></div>)}</div>}
 {rows.length>0&&<table><thead><tr><th>Document</th><th>Produit</th><th>Stock</th></tr></thead><tbody>{rows.map(r=><tr key={r.documentId}><td><button onClick={()=>select(r.documentId.slice("lab-manual/".length))}>{r.documentId}</button></td><td>{r.name}</td><td>{r.stock}</td></tr>)}</tbody></table>}
 <div className="actions"><button disabled={busy||!token||!page} onClick={()=>load(page-1)}>Précédent</button><button disabled={busy||!token||!more} onClick={()=>load(page+1)}>Suivant</button></div></section>;
}
