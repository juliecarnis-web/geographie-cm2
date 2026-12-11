#!/usr/bin/env python3
"""Contrôle au TNI (1920 × 1080) de TOUTES les questions du QCM, une par une, en mode « En classe » QCM :
la question, puis la réponse avec l'explication, sans aucun défilement (ni de la page, ni de la zone de la question),
rien sous le bas de l'écran, et un texte d'au moins 16 px (lettres A, B, C, D comprises). Aucune erreur JS.
Repris de l'appli « Histoire CM2 ». En plus, pour la géographie : quand la question cite un document, sa miniature
s'affiche en entier (image chargée, au moins 150 px de haut au TNI), la touche Z l'ouvre en grand et Échap la referme ;
même chose dans « Réviser » (miniature touchée → document en grand) et sur téléphone (pas de débordement horizontal).
   python3 tests/e2e_qcm.py      (ou npm run test:qcm)"""
import json, pathlib, threading, functools, http.server, socketserver, re, unicodedata
from playwright.sync_api import sync_playwright
ROOT = pathlib.Path(__file__).resolve().parent.parent / 'public'
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = socketserver.TCPServer(('127.0.0.1', 0), functools.partial(Q, directory=str(ROOT)))
threading.Thread(target=srv.serve_forever, daemon=True).start()
URL = f'http://127.0.0.1:{srv.server_address[1]}/'
MEASURE = """() => {
  const fl = document.querySelector('.flash'), m = document.querySelector('.fmain');
  const els = [...fl.querySelectorAll('.fmain *')].filter(e => e.offsetParent && [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()));
  const im = document.querySelector('.fmain .qdoc img'), r = im && im.getBoundingClientRect();
  return { page: document.documentElement.scrollHeight - innerHeight, zone: m ? m.scrollHeight - m.clientHeight : 0,
    below: Math.max(...els.map(e => e.getBoundingClientRect().bottom)) - innerHeight,
    fs: Math.min(...els.map(e => parseFloat(getComputedStyle(e).fontSize))), q: (document.querySelector('.fq') || {}).textContent || '',
    img: im ? { ok: im.complete && im.naturalWidth > 0, h: Math.round(r.height), inside: r.top >= -1 && r.bottom <= innerHeight + 1 && r.left >= -1 && r.right <= innerWidth + 1 } : null };
}"""
norm = lambda s: re.sub(r'\s+', ' ', unicodedata.normalize('NFC', s).replace(' ', ' ').replace(' ', ' ')).strip()
ok = ko = 0
def t(c, m):
    global ok, ko
    if c: ok += 1
    else: ko += 1; print('✗', m)
errs = []
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={'width': 1920, 'height': 1080})
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(URL + '#accueil'); pg.wait_for_selector('.modes')
    bank = pg.evaluate("async () => (await import('./js/content/qcm.js')).QCM")
    ndoc = 0
    for ch, qs in bank.items():
        pg.goto(URL + f'#classe?n={ch}&m=qcm&c={len(qs)}&t=0'); pg.wait_for_selector('#launch:not([disabled])')
        pg.click('#launch'); pg.wait_for_selector('.flash')
        seen = set()
        for k in range(len(qs)):
            pg.wait_for_function("() => [...document.querySelectorAll('.fmain img')].every((i) => i.complete)", timeout=5000)
            pg.wait_for_timeout(120)
            for state in ('question', 'réponse'):
                if state == 'réponse':
                    pg.keyboard.press('Space'); pg.wait_for_selector('.fans'); pg.wait_for_timeout(120)
                r = pg.evaluate(MEASURE)
                idx = [i for i, q in enumerate(qs) if norm(q[0]) == norm(r['q'])]
                code = f'G{ch}-{idx[0] + 1:02d}' if idx else f'G{ch}-?'
                if state == 'question': seen.add(code)
                t(r['page'] <= 2 and r['zone'] <= 2 and r['below'] <= 1, f'{code} ({state}) : défilement ou texte coupé ({r["page"]}, {r["zone"]}, {round(r["below"])})')
                t(r['fs'] >= 16, f'{code} ({state}) : texte de {r["fs"]:.1f} px (< 16 px)')
                doc = idx and len(qs[idx[0]]) > 5 and qs[idx[0]][5]
                t(bool(doc) == bool(r['img']), f'{code} ({state}) : miniature du document {"absente" if doc else "inattendue"}')
                if doc and r['img']:
                    t(r['img']['ok'] and r['img']['inside'] and r['img']['h'] >= 150, f'{code} ({state}) : miniature non chargée, coupée ou trop petite {r["img"]}')
            if doc:  # Z : le document s'ouvre en grand ; Échap le referme ; la séance continue
                ndoc += 1
                pg.keyboard.press('z'); pg.wait_for_selector('.zoomer', timeout=3000)
                big = pg.evaluate("() => { const i = document.querySelector('.zoomer img'); const r = i.getBoundingClientRect(); return [i.complete && i.naturalWidth > 0, Math.round(100 * Math.max(r.width / innerWidth, r.height / innerHeight))]; }")
                t(big[0] and big[1] >= 60, f'{code} : document agrandi non chargé ou trop petit (chargé, % de l’écran) {big}')
                pg.keyboard.press('Escape'); pg.wait_for_timeout(150)
                t(pg.locator('.zoomer').count() == 0 and pg.locator('.flash').count() == 1, f'{code} : Échap doit refermer le document sans quitter la séance')
            pg.keyboard.press('ArrowRight')
        t(len(seen) == len(qs) and f'G{ch}-?' not in seen, f'{ch} : {len(seen)} questions distinctes vues sur {len(qs)}')
    t(ndoc == sum(1 for qs in bank.values() for q in qs if len(q) > 5 and q[5]), f'questions avec document vues au TNI : {ndoc}')

    # Réviser (ordinateur puis téléphone) : les questions avec document passent d'abord (rotation : les autres sont marquées « vues »).
    for size, vp in (('ordinateur', {'width': 1280, 'height': 800}), ('téléphone', {'width': 390, 'height': 800})):
        pr = b.new_page(viewport=vp); pr.on('pageerror', lambda e: errs.append(str(e)))
        pr.goto(URL + '#accueil'); pr.wait_for_selector('.modes')
        seen = {f'qcm|00|{i}': 1 for i, q in enumerate(bank['00']) if not (len(q) > 5 and q[5])}
        pr.evaluate("(s) => { localStorage.setItem('cm2-geographie-v1', JSON.stringify({ seen: s, tick: 1 })); }", seen)
        pr.reload(); pr.wait_for_selector('.modes')  # l'appli relit le stockage (sinon elle l'écrase avec son état en mémoire)
        pr.goto(URL + '#reviser'); pr.wait_for_selector('#go')
        for nid in ['01', '02', '03']:
            if pr.locator(f'.ncard[data-id="{nid}"][aria-pressed="true"]').count(): pr.click(f'.ncard[data-id="{nid}"]')
        if not pr.locator('.ncard[data-id="00"][aria-pressed="true"]').count(): pr.click('.ncard[data-id="00"]')
        pr.click('.chip[data-g="count"][data-v="5"]'); pr.click('#go'); pr.wait_for_selector('#exo .choice')
        pr.wait_for_function("() => { const i = document.querySelector('#exo .qdoc img'); return i && i.complete; }", timeout=5000)
        im = pr.evaluate("() => { const i = document.querySelector('#exo .qdoc img'); const r = i.getBoundingClientRect(); return [i.naturalWidth > 0, Math.round(r.height), Math.round(r.right) <= innerWidth + 1, document.documentElement.scrollWidth <= innerWidth + 1]; }")
        t(im[0] and im[1] >= 100 and im[2] and im[3], f'Réviser ({size}) : miniature du document absente, trop petite ou qui déborde {im}')
        pr.click('#exo .qdoc img'); pr.wait_for_selector('.zoomer', timeout=3000)
        t(pr.locator('.zoomer img').count() == 1, f'Réviser ({size}) : toucher la miniature doit ouvrir le document en grand')
        pr.keyboard.press('Escape'); pr.wait_for_timeout(150)
        t(pr.locator('.zoomer').count() == 0 and pr.locator('#exo .choice').count() == 4, f'Réviser ({size}) : Échap doit refermer le document et laisser la question')
        pr.close()
    b.close()
srv.shutdown()
t(not errs, f'erreurs JS : {errs[:3]}')
print(('✗ ' if ko else '✓ ') + f'QCM au TNI : {ok} contrôles, {ko} erreur(s).')
raise SystemExit(1 if ko else 0)
