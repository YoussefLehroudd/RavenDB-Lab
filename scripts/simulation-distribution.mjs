// Modèle pédagogique déterministe de propagation asynchrone, indépendant du serveur.
import assert from "node:assert/strict";
const a=new Map(), b=new Map(), messages=[];
a.set("produits/carnet",12);
messages.push(["produits/carnet",12]);
console.log("Après écriture sur A", {a:a.get("produits/carnet"),b:b.get("produits/carnet")??null});
for(const [id,value] of messages)b.set(id,value);
assert.equal(b.get("produits/carnet"),12);
console.log("Après livraison sur B",{a:a.get("produits/carnet"),b:b.get("produits/carnet")});
