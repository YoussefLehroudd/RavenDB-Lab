import {z} from "zod";
import {runQuery} from "../../../lib/lab.mjs";
export const runtime="nodejs";
export const dynamic="force-dynamic";
const params=z.object({mode:z.enum(["catalogue","filtre","categories"]),budget:z.coerce.number().finite().min(0).max(10000).default(100)});
export async function GET(request:Request){
  const input=params.safeParse(Object.fromEntries(new URL(request.url).searchParams));
  if(!input.success)return Response.json({error:"Paramètres invalides."},{status:400});
  try{ return Response.json(await runQuery(input.data.mode,input.data.budget),{headers:{"Cache-Control":"no-store"}}); }
  catch{return Response.json({error:"Connexion au laboratoire indisponible."},{status:503});}
}
