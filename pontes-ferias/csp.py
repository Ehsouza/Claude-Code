#!/usr/bin/env python3
"""Política de segurança de conteúdo (CSP) do Bora?.

Calcula o hash de cada <script> embutido em public/index.html e grava o cabeçalho
Content-Security-Policy no firebase.json. Assim o navegador só roda os scripts que
são exatamente estes (e os arquivos .js do próprio site); qualquer código injetado
por um dado malicioso é ignorado.

Rode depois de mexer em qualquer <script> do index.html:
    python3 pontes-ferias/csp.py           # atualiza o firebase.json
    python3 pontes-ferias/csp.py --check   # só confere (sai com erro se estiver velho)
O deploy (.github/workflows/bora-deploy.yml) roda a versão que atualiza antes de publicar.
"""
import base64, hashlib, json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
HTML = ROOT / 'public' / 'index.html'
CONF = ROOT / 'firebase.json'


def hashes():
    s = HTML.read_text(encoding='utf-8')
    out = []
    for m in re.finditer(r'<script(\s[^>]*)?>(.*?)</script>', s, re.S):
        attrs, body = m.group(1) or '', m.group(2)
        if 'src=' in attrs:
            continue
        h = base64.b64encode(hashlib.sha256(body.encode('utf-8')).digest()).decode()
        out.append(f"'sha256-{h}'")
    if re.search(r'<[a-z][^>]*\son[a-z]+\s*=', s, re.I):
        sys.exit('index.html tem um atributo on...= embutido: a CSP bloqueia. Use addEventListener.')
    return out


def policy():
    g = 'https://*.googleapis.com'
    parts = {
        'default-src': ["'self'"],
        # Firebase vem de /fb/; o login com Google carrega o gapi de apis.google.com
        'script-src': ["'self'", *hashes(), 'https://apis.google.com'],
        'connect-src': ["'self'", g, 'https://pt.wikipedia.org', 'https://en.wikipedia.org', 'https://api.frankfurter.app'],
        'img-src': ["'self'", 'data:', 'blob:', 'https://upload.wikimedia.org', 'https://thumb.wikimedia.org', 'https://flagcdn.com',
                    'https://pt.wikipedia.org', 'https://en.wikipedia.org'],
        'style-src': ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
        'font-src': ["'self'", 'https://fonts.gstatic.com'],
        # janela de login do Firebase/Google
        'frame-src': ['https://pontes-ferias.firebaseapp.com', 'https://pontes-ferias.web.app',
                      'https://accounts.google.com', 'https://apis.google.com'],
        'object-src': ["'none'"],
        'base-uri': ["'none'"],
        'form-action': ["'self'"],
        'frame-ancestors': ["'none'"],
    }
    return '; '.join(k + ' ' + ' '.join(v) for k, v in parts.items())


def main():
    pol = policy()
    conf = json.loads(CONF.read_text(encoding='utf-8'))
    hs = next(h for h in conf['hosting']['headers'] if h['source'] == '**')['headers']
    cur = next((h for h in hs if h['key'] == 'Content-Security-Policy'), None)
    if '--check' in sys.argv:
        if not cur or cur['value'] != pol:
            sys.exit('CSP do firebase.json está desatualizada: rode python3 pontes-ferias/csp.py')
        print('CSP ok')
        return
    if cur:
        cur['value'] = pol
    else:
        hs.append({'key': 'Content-Security-Policy', 'value': pol})
    CONF.write_text(json.dumps(conf, indent=2, ensure_ascii=False) + '\n', encoding='utf-8')
    print('CSP gravada:', pol[:120], '...')


if __name__ == '__main__':
    main()
