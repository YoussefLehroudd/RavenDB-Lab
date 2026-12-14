import {describe,it,expect} from "vitest";
import {input} from "../lib/explorer.mjs";
describe("Validation des documents",()=>{
 it.each(["../escape","Lab/1","a b",""])("rejette un identifiant hors atelier",slug=>{
  expect(input.safeParse({action:"read",slug}).success).toBe(false);
 });
 it("refuse un prix négatif",()=>{
  expect(input.safeParse({action:"create",slug:"carnet",document:{name:"Carnet",category:"Test",price:-1,stock:2}}).success).toBe(false);
 });
 it("accepte un produit entier en MAD",()=>{
  expect(input.safeParse({action:"create",slug:"carnet",document:{name:"Carnet",category:"Test",price:40,stock:2}}).success).toBe(true);
 });
});
