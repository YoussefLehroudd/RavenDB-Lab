// Distribution applicative sur deux serveurs RavenDB indépendants du TP local.
import assert from "node:assert/strict";
import {DocumentStore} from "ravendb";
const stores=[18880,18882].map(port=>new DocumentStore("http://127.0.0.1:"+port,"PartitionTP").initialize());
async function withSession(node,fn){const s=stores[node].openSession();try{return await fn(s);}finally{s.dispose();}}
try {
 const observations=[];
 for(const numero of [100,101,102,103]){
  const node=numero%2, id="commandes/"+numero;
  await withSession(node,async s=>{
   if(await s.load(id))return;
   const doc={numero,montantMAD:numero-65};await s.store(doc,id,{changeVector:""});
   s.advanced.getMetadataFor(doc)["@collection"]="Commandes";await s.saveChanges();
  });
  const home=await withSession(node,s=>s.load(id));
  const other=await withSession(1-node,s=>s.load(id));
  assert.equal(home.numero,numero);assert.equal(other,null);
  observations.push({numero,serveur:node?"B":"A",lectureLocale:home.montantMAD,lectureAutre:other});
 }
 console.log(JSON.stringify({methode:"Partitionnement applicatif par parité",observations},null,2));
}finally{for(const s of stores)s.dispose();}
