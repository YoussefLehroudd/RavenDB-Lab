import assert from "node:assert/strict";
import {database} from "../lib/store.mjs";
import {queries,runQuery,stats} from "../lib/lab.mjs";
import {transaction} from "./transaction.mjs";
try{
 const results={};
 for(const mode of Object.keys(queries)) results[mode]=await runQuery(mode);
 assert(results.filtre.rows.some(r=>r.name==="Carnet A5"));
 assert(results.filtre.rows.every(r=>r.price<=100));
 assert(results.categories.rows.length>=2);
 results.transaction=await transaction();
 results.statistiques=await stats();
 console.log(JSON.stringify(results,null,2));
}finally{database().dispose();}
