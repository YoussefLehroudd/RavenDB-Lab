"""Run an isolated, disposable RavenDB lab with an extracted Raven.Server binary."""
import argparse, json, os, pathlib, subprocess, tempfile, time, urllib.request, urllib.error
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("server", type=pathlib.Path)
parser.add_argument("--license-path", type=pathlib.Path)
parser.add_argument("--evidence", type=pathlib.Path, help="JSON écrit après vérification directe A→B puis B→A")
args = parser.parse_args()
if args.evidence and args.evidence.exists():
    parser.error("Choisir un nouveau chemin de preuve.")
binary = args.server.resolve()
client = urllib.request.build_opener(urllib.request.ProxyHandler({}))
def call(port, path, data=None, method=None):
    request = urllib.request.Request(f"http://127.0.0.1:{port}{path}", method=method,
        data=None if data is None else json.dumps(data).encode(), headers={"Content-Type":"application/json"})
    with client.open(request, timeout=20) as response:
        content = response.read()
        return json.loads(content) if content else None
with tempfile.TemporaryDirectory() as folder:
    processes = []
    def start(index):
        port = 18880 + 2 * index
        cfg = pathlib.Path(folder) / f"config-{index}.json"
        settings = {"ServerUrl":f"http://127.0.0.1:{port}", "ServerUrl.Tcp":f"tcp://127.0.0.1:{port+1}",
                    "Setup.Mode":"None","DataDir":str(pathlib.Path(folder)/f"data-{index}"),
                    "License.Eula.Accepted":True,"Security.UnsecuredAccessAllowed":"Local"}
        if args.license_path:
            settings["License.Path"]=str(args.license_path.resolve())
        cfg.write_text(json.dumps(settings))
        process = subprocess.Popen([str(binary), "-c", str(cfg), "--non-interactive"],cwd=binary.parent,
                                   stdout=subprocess.DEVNULL,stderr=subprocess.STDOUT)
        processes.append(process)
        for _ in range(100):
            if process.poll() is not None:
                raise RuntimeError("Démarrage impossible. Vérifier le binaire et les ports.")
            try:
                return call(port, "/build/version")["FullVersion"]
            except OSError:
                time.sleep(0.2)
        raise TimeoutError("Démarrage RavenDB")
    try:
        print("Version serveur", start(0), flush=True)
        start(1)
        factor = 2
        try:
            call(18880,"/admin/cluster/node?url=http%3A%2F%2F127.0.0.1%3A18882&tag=B",method="PUT")
        except urllib.error.HTTPError as error:
            detail=json.loads(error.read())
            if error.code != 402 or not detail["Type"].endswith("LicenseLimitException"):
                raise
            if args.license_path or args.evidence:
                raise RuntimeError("La licence active ne permet pas la jonction du second membre (HTTP 402).") from None
            factor=1
            print("Réplication multinœud bloquée par la licence locale.",flush=True)
            for port in (18880,18882):
                call(port,"/admin/databases?name=PartitionTP&replicationFactor=1",{"DatabaseName":"PartitionTP"},"PUT")
            subprocess.run(["node","scripts/partition.mjs"],check=True)
        if factor == 2:
            for _ in range(120):
                topology=call(18880,"/cluster/topology")["Topology"]
                if set(topology["Members"]) == {"A","B"}: break
                time.sleep(.5)
            else: raise TimeoutError("Second membre en attente : "+str(topology))
        call(18880,f"/admin/databases?name=RavenDBLab&replicationFactor={factor}",{"DatabaseName":"RavenDBLab"},"PUT")
        env={**os.environ,"RAVENDB_URL":"http://127.0.0.1:18880","RAVENDB_DATABASE":"RavenDBLab"}
        for script in ("seed","seed","indexes","verify"):
            subprocess.run(["node",f"scripts/{script}.mjs"],env=env,check=True)
        path="/databases/RavenDBLab/docs?id=lab-products%2Fcarnet"
        if factor==2:
            from preuve_replication import verifier
            verifier(call,args.evidence)
        processes[0].terminate();processes[0].wait(timeout=30)
        start(0)
        assert call(18880,path)["Results"][0]["price"]==35
        print("Persistance après redémarrage du serveur confirmée.")
    finally:
        for process in processes:
            if process.poll() is None:process.terminate()
        for process in processes:process.wait(timeout=30)
