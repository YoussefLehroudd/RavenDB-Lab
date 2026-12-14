import js from "@eslint/js";
import ts from "typescript-eslint";
import globals from "globals";
export default ts.config({ignores:[".next/**","node_modules/**","next-env.d.ts"]},js.configs.recommended,...ts.configs.recommended,{languageOptions:{globals:{...globals.node,...globals.browser}}});
