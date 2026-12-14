import {seed} from "../lib/seed.mjs";
import {database} from "../lib/store.mjs";
try{await seed();}finally{database().dispose();}
