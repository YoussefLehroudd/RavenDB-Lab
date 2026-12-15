"use client";
import Explorer from "./explorer";
import {useState} from "react";
export default function Atelier(){
 const [token,key]=useState(""),[slug,identify]=useState("carnet-test"),[version,rev]=useState(""),[doc,write]=useState('{"name":"Carnet de terrain","category":"Papeterie","price":45,"stock":8}'),[result,show]=useState(""),[busy,wait]=useState(false);
 async function invoke(mode:string,action?:string){
  if(action==="delete"&&!confirm("Supprimer ce document de l’atelier ?"))return;
  wait(true);
  try{
   const start=performance.now();
   const body=action?JSON.stringify({action,slug,version:version||undefined,document:["create","update"].includes(action)?JSON.parse(doc):undefined}):undefined;
   const r=await fetch("/api/operator?mode="+mode,{method:"POST",headers:{authorization:"Bearer "+token,"Content-Type":"application/json"},body});
   const data=await r.json();
   if(!r.ok)throw new Error(data.error||"Échec de la requête");
   if(action){rev(data.version||"");if(action==="read"&&data.before)write(JSON.stringify(data.before,null,2));}
   show(JSON.stringify({dureeMs:Math.round(performance.now()-start),...data},null,2));
  }catch(e){show(e instanceof Error?e.message:"Échec réseau");}finally{wait(false);}
 }
 return <main><header><b>◈ &nbsp; RavenDB Lab</b><a href="/">Retour au cours</a></header><article><section><small>ESPACE OPÉRATEUR</small><h1>Atelier documentaire</h1><p>Chargez un document avant de le modifier. Le vecteur de changement protège les mises à jour concurrentes.</p><label>Jeton opérateur <input type="password" autoComplete="off" value={token} onChange={e=>key(e.target.value)}/></label></section><Explorer token={token} select={value=>{identify(value);rev("");document.getElementById("edition")?.scrollIntoView();}}/><section id="edition" className="paper"><h2>Documents de travail</h2><label>Identifiant <input value={slug} onChange={e=>{identify(e.target.value);rev("");}}/></label><textarea aria-label="Document JSON" value={doc} onChange={e=>write(e.target.value)}/><div className="actions">{[["create","Créer"],["read","Lire"],["update","Modifier"],["delete","Supprimer"]].map(([a,t])=><button key={a} disabled={busy||!token||(["update","delete"].includes(a)&&!version)} onClick={()=>invoke("document",a)}>{t}</button>)}</div></section><section><h2>Expériences</h2><div className="actions">{[["stats","Statistiques"],["seed","Initialiser le catalogue"],["transaction","Tester le transfert ACID"]].map(([m,t])=><button disabled={busy||!token} key={m} onClick={()=>invoke(m)}>{t}</button>)}</div><pre aria-live="polite">{busy?"Exécution…":result||"Le résultat apparaîtra ici."}</pre></section></article></main>;
}
