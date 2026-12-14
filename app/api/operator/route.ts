import {createHash,timingSafeEqual} from "node:crypto";
import {transaction} from "../../../scripts/transaction.mjs";
import {seed} from "../../../lib/seed.mjs";
import {stats} from "../../../lib/lab.mjs";
export const runtime="nodejs";
export async function POST(req:Request){
 const secret=process.env.LAB_OPERATOR_TOKEN;
 const hash=(s:string)=>createHash("sha256").update(s).digest();
 if(!secret || !timingSafeEqual(hash(req.headers.get("authorization") || ""),hash("Bearer "+secret)))return Response.json({error:"Accès réservé."},{status:401});
 const mode=new URL(req.url).searchParams.get("mode");
 try{
  switch(mode){
    case "seed":await seed();return Response.json({ok:true});
    case "transaction":return Response.json(await transaction());
    case "stats":return Response.json(await stats());
    default:return Response.json({error:"Opération inconnue."},{status:400});
  }
 }catch{return Response.json({error:"Opération RavenDB indisponible."},{status:503});}
}
