from pathlib import Path
import base64,re
root=Path(__file__).resolve().parent
def embed(match):
    return ';base64,'+base64.b64encode((root/match[1]).read_bytes()).decode('ascii')
page=re.sub(r',\{\{(assets/[\w.]+)\}\}',embed,(root/'template.html').read_text(encoding='utf-8'))
(root/'Amedina.html').write_bytes((page+(root/'game.js').read_text(encoding='utf-8')+'</script>').encode())
