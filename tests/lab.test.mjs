import test from "node:test";
import assert from "node:assert/strict";
import {queries,runQuery} from "../lib/lab.mjs";
test("les trois requêtes publiques sont bornées",()=>{assert.equal(Object.keys(queries).length,3);for(const q of Object.values(queries))assert.match(q,/limit 20$/);});
test("rejette une opération libre",async()=>{await assert.rejects(runQuery("delete"),/inconnue/);});
test("rejette une propriété héritée",async()=>{await assert.rejects(runQuery("constructor"),/inconnue/);});
