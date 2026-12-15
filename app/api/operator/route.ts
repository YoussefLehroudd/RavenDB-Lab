import {createHash,timingSafeEqual} from "node:crypto";
import {transaction} from "../../../scripts/transaction.mjs";
import {seed} from "../../../lib/seed.mjs";
import {stats} from "../../../lib/lab.mjs";
import {edit,listDocuments} from "../../../lib/explorer.mjs";
import {ZodError} from "zod";
export const runtime="nodejs";
export async function POST(req:Request){
 const secret=process.env.LAB_OPERATOR_TOKEN;
 const hash=(s:string)=>createHash("sha256").update(s).digest();
 if(!secret || !timingSafeEqual(hash(req.headers.get("authorization") || ""),hash("Bearer "+secret)))return Response.json({error:"Accès réservé."},{status:401});
 const mode=new URL(req.url).searchParams.get("mode");
 try{
  switch(mode){
    case "liste":return Response.json(await listDocuments(await req.json()));
    case "document":return Response.json(await edit(await req.json()));
    case "seed":await seed();return Response.json({ok:true});
    case "transaction":return Response.json(await transaction());
    case "stats":return Response.json(await stats());
    default:return Response.json({error:"Opération inconnue."},{status:400});
  }
 }catch(err){
  if(err instanceof ZodError || err instanceof SyntaxError)return Response.json({error:"Document invalide."},{status:400});
  if(err instanceof Error && (err.message==="Conflit" || err.name.includes("Concurrency")))return Response.json({error:"Version périmée ou identifiant indisponible. Relisez le document."},{status:409});
  return Response.json({error:"Opération RavenDB indisponible."},{status:503});}
}
