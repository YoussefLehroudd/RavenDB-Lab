import {database} from "./store.mjs";
const products=[["carnet","Carnet A5","Papeterie",35,12],["lampe","Lampe de bureau","Bureau",180,4],["stylo","Stylo plume","Papeterie",65,8],["support","Support écran","Bureau",240,3]];
export async function seed(){
const session=database().openSession();
try{
  for(const [slug,name,category,price,stock] of products){
    const id="lab-products/"+slug;
    if(await session.load(id)) continue;
    const doc={name,category,price,stock};
    await session.store(doc,id,{changeVector:""});
    session.advanced.getMetadataFor(doc)["@collection"]="LabProducts";
  }
  await session.saveChanges();
}finally{session.dispose();}
}
