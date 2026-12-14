import { DocumentStore } from "ravendb";

let store;
export function database() {
  if (store) return store;
  const url = new URL(process.env.RAVENDB_URL);
  const local = ["127.0.0.1","localhost"].includes(url.hostname);
  if (!local && url.protocol !== "https:") throw new Error("HTTPS requis");
  const cert = process.env.RAVENDB_CERTIFICATE_BASE64;
  if (!local && !cert) throw new Error("Certificat requis");
  store = new DocumentStore(url.href, process.env.RAVENDB_DATABASE || "RavenDBLab",
    cert ? {type:"pfx",certificate:Buffer.from(cert,"base64"),password:process.env.RAVENDB_CERTIFICATE_PASSWORD || undefined} : undefined);
  store.initialize();
  return store;
}
