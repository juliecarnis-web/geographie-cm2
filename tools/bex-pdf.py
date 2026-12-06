#!/usr/bin/env python3
"""Fabrique les PDF des BEX (banque d'exercices) : prive/bex.pdf (sans lignes) et prive/bex-lignes.pdf (avec lignes au recto).
Une feuille A4 paysage par page, 2 pages par exercice (recto puis verso), dans l'ordre du manuel.
Pourquoi un PDF tout fait ? L'impression depuis le navigateur dépend des réglages de chacun (marges, échelle, orientation ;
Safari et Firefox gèrent mal le format A4 paysage) : du texte peut manquer et des pages blanches s'insérer.
Le PDF, lui, s'imprime pareil partout. `npm run chiffrer` le chiffre ensuite dans public/prof/ avec le reste.

Prérequis : Python + Playwright (Chromium), et un coffre public/prof/ chiffré avec le mot de passe donné en MDP.
   MDP='mot de passe du coffre' python3 tools/bex-pdf.py
À relancer après toute modification de prive/exercices.mjs (puis `npm run chiffrer`)."""
import os, sys, json, pathlib, threading, functools, http.server, socketserver
from playwright.sync_api import sync_playwright
ROOT = pathlib.Path(__file__).resolve().parent.parent
PW = os.environ.get('MDP', 'apercu-geographie-cm2')
OUT = {False: ROOT / 'prive/bex.pdf', True: ROOT / 'prive/bex-lignes.pdf'}

class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = socketserver.TCPServer(('127.0.0.1', 0), functools.partial(Q, directory=str(ROOT / 'public')))
threading.Thread(target=srv.serve_forever, daemon=True).start()
url = f'http://127.0.0.1:{srv.server_address[1]}/'

with sync_playwright() as p:
    br = p.chromium.launch()
    pg = br.new_page(viewport={'width': 1440, 'height': 900})
    errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(url + '#prof'); pg.wait_for_selector('#pw'); pg.fill('#pw', PW); pg.click('#pgo')
    pg.wait_for_selector('#pnums', timeout=30000)
    pg.click('#pclear'); pg.fill('#pnums', 'ch0 ch1 ch2 ch3'); pg.click('#psel button[type=submit]'); pg.wait_for_timeout(200)
    pg.click('#pprint'); pg.wait_for_selector('#xpaper'); pg.click('[data-v="bex"]')
    ordre = None
    for lignes in (False, True):
        pg.wait_for_selector('#xpaper[data-ready="1"]', timeout=180000)
        if pg.is_checked('#xlines') != lignes:
            pg.click('#xlines'); pg.wait_for_timeout(300); pg.wait_for_selector('#xpaper[data-ready="1"]', timeout=180000)
        over = json.loads(pg.get_attribute('#xpaper', 'data-over') or '{}')
        if over.get('recto') or over.get('verso'):
            sys.exit(f'✗ Débordement ({"avec" if lignes else "sans"} lignes) : {over}. Rien n’a été écrit.')
        n = pg.eval_on_selector_all('.brecto', 'els => els.map(e => e.dataset.n)')
        if ordre is None: ordre = n
        elif n != ordre: sys.exit('✗ Ordre des exercices différent entre les deux PDF.')
        pg.emulate_media(media='print')
        pg.pdf(path=str(OUT[lignes]), prefer_css_page_size=True, print_background=True)
        pg.emulate_media(media='screen')
        print(f'✓ {OUT[lignes].relative_to(ROOT)} : {len(n)} exercices, {2 * len(n)} pages')
    br.close()
srv.shutdown()
if errs: sys.exit('✗ Erreurs JS : ' + ' | '.join(errs))
(ROOT / 'prive/bex.json').write_text(json.dumps({'ordre': ordre, 'pages': 2 * len(ordre)}, ensure_ascii=False))
print('✓ prive/bex.json : ordre des exercices. Lancez maintenant « npm run chiffrer ».')
