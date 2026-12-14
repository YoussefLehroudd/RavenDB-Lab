import {IndexDefinition,PutIndexesOperation} from "ravendb";
import {database} from "../lib/store.mjs";
try{
 const map=new IndexDefinition();map.name="LabProducts/ParCategorie";
 map.maps=new Set(["from p in docs.LabProducts select new { p.category, p.price }"]);
 const aggregate=new IndexDefinition();aggregate.name="LabProducts/ValeurParCategorie";
 aggregate.maps=new Set(["from p in docs.LabProducts select new { p.category, valeur = p.price * p.stock }"]);
 aggregate.reduce="from r in results group r by r.category into g select new { category = g.Key, valeur = g.Sum(x => x.valeur) }";
 await database().maintenance.send(new PutIndexesOperation(map,aggregate));
 const session=database().openSession();
 try{
  const rows=await session.advanced.rawQuery("from index 'LabProducts/ValeurParCategorie' select category, valeur").waitForNonStaleResults(10000).all();
  console.log(JSON.stringify(rows.map(({category,valeur})=>({category,valeur})),null,2));
 }finally{session.dispose();}
}finally{database().dispose();}
