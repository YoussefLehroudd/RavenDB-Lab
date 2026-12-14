import { GetBuildNumberOperation, GetStatisticsOperation, GetCollectionStatisticsOperation } from "ravendb";
import { database } from "./store.mjs";

export const queries = {
  catalogue: "from LabProducts order by price as long select name, category, price, stock limit 20",
  filtre: "from LabProducts where price <= $budget order by price as long select name, price, stock limit 20",
  categories: "from LabProducts group by category select key() as categorie, count() as produits limit 20"
};
export async function runQuery(mode, budget=100) {
  if (!Object.hasOwn(queries,mode)) throw new Error("Requête inconnue");
  const session=database().openSession();
  try {
    const start=performance.now();
    const query=session.advanced.rawQuery(queries[mode]);
    if(mode==="filtre") query.addParameter("budget",budget);
    const rows=await query.waitForNonStaleResults(5000).all();
    return {rql:queries[mode],rows:rows.map(row=>Object.fromEntries(Object.entries(row).filter(([key])=>key!=="@metadata"))),elapsedMs:Math.round(performance.now()-start)};
  } finally {session.dispose();}
}
export async function stats(){
  const s=await database().maintenance.send(new GetStatisticsOperation());
  const c=await database().maintenance.send(new GetCollectionStatisticsOperation());
  const version=await database().maintenance.server.send(new GetBuildNumberOperation());
  return {version:version.fullVersion,collections:c.collections,documents:s.countOfDocuments,indexes:s.indexes.map(i=>i.name)};
}
