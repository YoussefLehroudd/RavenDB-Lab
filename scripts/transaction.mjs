import assert from "node:assert/strict";
import {randomUUID} from "node:crypto";
import {database} from "../lib/store.mjs";
export async function transaction(){
  const db=database(), id="lab-tests/"+randomUUID();
  const a=id+"/depart", b=id+"/arrivee";
  const sessions=[];
  function open(){const s=db.openSession();sessions.push(s);return s;}
  try{
    const seed=open();
    for(const [key,stock] of [[a,10],[b,0]]){
      const doc={stock};await seed.store(doc,key,{changeVector:""});
      seed.advanced.getMetadataFor(doc)["@collection"]="LabTransfers";
    }
    await seed.saveChanges();
    const stale=open(); stale.advanced.useOptimisticConcurrency=true;
    const obsolete=await stale.load(a);
    const target=await stale.load(b);
    const live=open();live.advanced.useOptimisticConcurrency=true;
    (await live.load(a)).stock-=3;(await live.load(b)).stock+=3;
    const observer=open();
    const avantValidation=[(await observer.load(a)).stock,(await observer.load(b)).stock];
    assert.deepEqual(avantValidation,[10,0]);
    await live.saveChanges();
    const verify=open();
    const after=[(await verify.load(a)).stock,(await verify.load(b)).stock];
    assert.deepEqual(after,[7,3]);
    obsolete.stock=9; target.stock=1;
    await assert.rejects(stale.saveChanges(),e=>e.name.includes("Concurrency"));
    const fresh=open();
    const final=[(await fresh.load(a)).stock,(await fresh.load(b)).stock];
    assert.deepEqual(final,after);
    return {avant:[10,0],avantValidation,apresTransfert:after,apresConflit:final,total:final[0]+final[1],conflit:"écriture concurrente refusée"};
  }finally{
    try {const cleanup=open();await cleanup.delete(a);await cleanup.delete(b);await cleanup.saveChanges();}
    finally{for(const s of sessions)s.dispose();}
  }
}
