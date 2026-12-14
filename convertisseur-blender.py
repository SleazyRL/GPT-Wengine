"""Convertisseur local pour l'import .BLEND dans GPT-Wengine Studio.

Usage : python convertisseur-blender.py
Depuis un site hébergé : python convertisseur-blender.py https://compte.github.io
Si Blender n'est pas dans PATH, ajoutez --blender /chemin/vers/blender.
"""
import argparse
import json
import secrets
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path
import shutil
import subprocess
import tempfile
from urllib.parse import urlsplit

MAX_BLEND = 24 * 1024 * 1024
MAX_OBJ = 3 * 1024 * 1024
EXPORT_SCRIPT = """
import bpy
import sys
path = sys.argv[sys.argv.index('--') + 1]
if hasattr(bpy.ops.wm, 'obj_export'):
    bpy.ops.wm.obj_export(filepath=path, export_materials=False,
        export_triangulated_mesh=True, forward_axis='NEGATIVE_Z', up_axis='Y')
else:
    bpy.ops.export_scene.obj(filepath=path, use_materials=False,
        use_triangles=True, axis_forward='-Z', axis_up='Y')
"""

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('origin', nargs='?', default='null')
    parser.add_argument('--blender', default='blender')
    args = parser.parse_args()
    origin = args.origin.rstrip('/')
    if origin != 'null':
        parsed = urlsplit(origin)
        if parsed.scheme not in ('http', 'https') or not parsed.netloc or parsed.path or parsed.query or parsed.fragment:
            parser.error('Indique uniquement l’origine du site, par exemple https://compte.github.io.')
    blender = shutil.which(args.blender)
    if not blender:
        parser.error('Blender est introuvable. Utilise --blender avec le chemin vers son exécutable.')

    local = 'http://127.0.0.1:8765'
    ticket = secrets.token_hex(24)
    html = """<!doctype html><meta charset="utf-8"><title>Import Blender · Wengine</title>
    <p id="status">En attente du fichier Wengine…</p>
    <script>
    const hostOrigin = HOST_ORIGIN;
    const outgoing = hostOrigin === 'null' ? '*' : hostOrigin;
    const nonce = new URLSearchParams(location.search).get('request');
    const status = document.getElementById('status');
    window.addEventListener('message', async event => {
      if (event.source !== window.opener || event.origin !== hostOrigin ||
          event.data?.request !== nonce || !(event.data.bytes instanceof ArrayBuffer)) return;
      status.textContent = 'Conversion en cours avec Blender…';
      try {
        const response = await fetch('/convert', {method:'POST',
          headers:{'Content-Type':'application/octet-stream','X-Wengine-Token':TICKET},body:event.data.bytes});
        const data = await response.text();
        if (!response.ok) throw Error(data);
        window.opener.postMessage({request:nonce,model:data},outgoing);
        status.textContent = 'Conversion terminée. Tu peux fermer cette fenêtre.';
      } catch (error) {
        window.opener.postMessage({request:nonce,error:error.message},outgoing);
        status.textContent = error.message;
      }
    });
    if (window.opener && /^[a-f0-9]{32}$/.test(nonce)) {
      window.opener.postMessage({request:nonce,ready:true},outgoing);
    } else {
      status.textContent = 'Sélectionne un fichier BLEND dans Wengine puis clique sur Convertir.';
    }
    </script>""".replace('HOST_ORIGIN',json.dumps(origin)).replace('TICKET',json.dumps(ticket))

    class Converter(BaseHTTPRequestHandler):
        def allowed(self):
            request_origin = self.headers.get('Origin')
            return (self.path == '/convert' and request_origin == local and
                    self.headers.get('X-Wengine-Token') == ticket)

        def reply(self, status, data=b''):
            self.send_response(status)
            self.send_header('Content-Type', 'text/plain; charset=utf-8')
            self.send_header('Content-Length', str(len(data)))
            self.end_headers()
            if data:
                self.wfile.write(data)

        def do_GET(self):
            if urlsplit(self.path).path != '/':
                self.reply(404)
                return
            body = html.encode()
            self.send_response(200)
            self.send_header('Content-Type', 'text/html; charset=utf-8')
            self.send_header('Content-Length', str(len(body)))
            self.send_header('Cache-Control', 'no-store')
            self.end_headers()
            self.wfile.write(body)

        def do_POST(self):
            if not self.allowed():
                self.reply(403)
                return
            try:
                size = int(self.headers.get('Content-Length', '0'))
                if not 0 < size <= MAX_BLEND:
                    self.reply(413, b'Fichier BLEND trop volumineux ou vide.')
                    return
                self.connection.settimeout(8)
                payload = self.rfile.read(size)
                with tempfile.TemporaryDirectory(prefix='wengine-blend-') as folder:
                    root = Path(folder)
                    model = root / 'source.blend'
                    export = root / 'model.obj'
                    script = root / 'export.py'
                    model.write_bytes(payload)
                    script.write_text(EXPORT_SCRIPT, encoding='utf-8')
                    subprocess.run(
                        [blender, '--background', '--disable-autoexec', str(model),
                         '--python-exit-code', '1', '--python', str(script), '--', str(export)],
                        cwd=root, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
                        check=True, timeout=70,
                    )
                    if export.stat().st_size > MAX_OBJ:
                        self.reply(413, b'Maillage OBJ converti trop volumineux.')
                        return
                    self.reply(200, export.read_bytes())
            except (OSError, ValueError, subprocess.SubprocessError):
                self.reply(422, 'Impossible de convertir ce fichier avec Blender.'.encode())

    print(f'Convertisseur Wengine sur http://127.0.0.1:8765 pour {origin}. Ctrl+C pour arrêter.', flush=True)
    with HTTPServer(('127.0.0.1', 8765), Converter) as server:
        server.serve_forever()

if __name__ == '__main__':
    main()
