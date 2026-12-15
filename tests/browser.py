import pathlib,json,os,urllib.request,time
from playwright.sync_api import sync_playwright
op=urllib.request.build_opener(urllib.request.ProxyHandler({}))
for i in range(80):
 try:op.open('http://127.0.0.1:3000');break
 except OSError:time.sleep(.3)
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path=os.environ.get('CHROME_EXECUTABLE'),args=['--no-sandbox','--no-proxy-server','--js-flags=--jitless','--disable-gpu','--disable-dev-shm-usage'])
 p=browser.new_page(viewport={'width':1320,'height':930})
 p.goto('http://127.0.0.1:3000');p.screenshot(path='docs/screenshots/01-accueil.png')
 p.get_by_role('button',name='Exécuter sur RavenDB').click()
 p.wait_for_function("document.querySelector('#console pre[aria-live]')?.textContent.includes('Carnet A5')")
 p.locator('#console .paper').screenshot(path='docs/screenshots/02-rql.png')
 p.goto('http://127.0.0.1:3000/atelier')
 p.get_by_label('Jeton opérateur').fill(os.environ['LAB_OPERATOR_TOKEN'])
 p.get_by_role('button',name='Rechercher',exact=True).click()
 p.wait_for_function("document.body.innerText.includes('Aucun document')")
 for label in ['Créer','Lire','Modifier','Lire','Supprimer']:
  if label=='Modifier':
   d=json.loads(p.get_by_label('Document JSON').input_value());d['stock']=17;p.get_by_label('Document JSON').fill(json.dumps(d))
  if label=='Supprimer':p.once('dialog',lambda d:d.accept())
  with p.expect_response(lambda r:'/api/operator?' in r.url) as resp:
   p.get_by_role('button',name=label,exact=True).click()
  assert resp.value.status==200
  p.wait_for_function("document.querySelector('pre').textContent.includes('dureeMs')")
  assert 'Version périmée' not in p.locator('pre').inner_text()
 p.get_by_role('button',name='Tester le transfert ACID').click()
 p.wait_for_function("document.querySelector('pre').textContent.includes('apresConflit')")
 p.locator('section').last.screenshot(path='docs/screenshots/03-transaction.png')
 p.set_viewport_size({'width':390,'height':844});p.goto('http://127.0.0.1:3000')
 assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
 p.screenshot(path='docs/screenshots/04-mobile.png')
 assert p.request.post('http://127.0.0.1:3000/api/operator?mode=stats').status==401
 assert p.request.get('http://127.0.0.1:3000/api/lab?mode=libre').status==400
 print('Playwright OK: accueil, RQL, CRUD, transaction, 390px, 401 et 400')
