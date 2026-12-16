"""Vérifier la réplication native sur la base temporaire du lanceur local."""
from datetime import datetime, timezone
import json
import os
from pathlib import Path
import tempfile
import time
import urllib.error
from uuid import uuid4

def verifier(call, destination):
    ports = {"A": 18880, "B": 18882}
    document_id = "preuve-g6/" + uuid4().hex
    path = "/databases/RavenDBLab/docs?id=" + document_id
    limit = time.monotonic() + 60
    while True:
        record = call(ports["A"], "/admin/databases?name=RavenDBLab")
        members = sorted(record["Topology"]["Members"])
        if members == ["A", "B"]:
            break
        if time.monotonic() >= limit:
            raise TimeoutError("Les deux membres de la base ne sont pas actifs.")
        time.sleep(0.4)
    observations = []
    for revision, (source, target) in enumerate([("A", "B"), ("B", "A")], 1):
        marker = uuid4().hex
        body = {"revision": revision, "marqueur": marker, "@metadata": {"@collection": "PreuvesG6"}}
        written = call(ports[source], path, body, "PUT")
        limit = time.monotonic() + 45
        while True:
            try:
                docs = call(ports[target], path)["Results"]
            except urllib.error.HTTPError as error:
                if error.code != 404:
                    raise
                docs = []
            if docs and docs[0] and docs[0].get("marqueur") == marker:
                break
            if time.monotonic() >= limit:
                raise TimeoutError(f"Version {revision} absente sur {target}.")
            time.sleep(0.25)
        doc = docs[0]
        if (doc["revision"] != revision or doc["@metadata"]["@id"] != document_id
                or doc["@metadata"]["@change-vector"] != written["ChangeVector"]):
            raise RuntimeError("Les identifiants ou versions ne concordent pas entre les deux membres.")
        observations.append({"source":source, "lecture_directe_sur":target, "revision":revision,
                             "marqueur":marker, "vecteur":written["ChangeVector"],
                             "observation_utc":datetime.now(timezone.utc).isoformat()})
    evidence = {"base":"RavenDBLab","membres":members,"id":document_id,"observations":observations}
    if destination:
        target = Path(destination).resolve()
        target.parent.mkdir(parents=True, exist_ok=True)
        with tempfile.NamedTemporaryFile(mode="w",dir=target.parent,delete=False,encoding="utf-8") as file:
            json.dump(evidence,file,ensure_ascii=False,indent=2)
        os.replace(file.name,target)
    print(json.dumps(evidence,ensure_ascii=False,indent=2))
