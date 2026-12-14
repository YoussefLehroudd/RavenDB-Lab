import {z} from "zod";
import {database} from "./store.mjs";
const fields=z.object({name:z.string().trim().min(1).max(100),category:z.string().trim().min(1).max(50),price:z.number().int().nonnegative().max(100000),stock:z.number().int().nonnegative().max(100000)});
export const input=z.object({action:z.enum(["create","read","update","delete"]),slug:z.string().regex(/^[a-z0-9-]{1,48}$/),document:fields.optional(),version:z.string().min(1).max(512).optional()});
export async function edit(raw){
 const data=input.parse(raw), key="lab-manual/"+data.slug;
 const session=database().openSession();
 try{
  const current=await session.load(key);
  const before=current?fields.parse(current):null;
  const version=current?session.advanced.getChangeVectorFor(current):null;
  if(data.action==="read")return {before,version};
  if(data.action==="create" && current)throw new Error("Conflit");
  if(data.action!=="create" && (!current||version!==data.version))throw new Error("Conflit");
  if(data.action==="delete"){await session.delete(key,data.version);}
  else{
   const doc=fields.parse(data.document);
   if(current){session.advanced.useOptimisticConcurrency=true;Object.assign(current,doc);}
   else{await session.store(doc,key,{changeVector:""});session.advanced.getMetadataFor(doc)["@collection"]="LabManual";}
  }
  await session.saveChanges();
  return {before,after:data.action==="delete"?null:data.document};
 }finally{session.dispose();}
}
