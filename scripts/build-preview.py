#!/usr/bin/env python3
"""
Genera una vista previa de la Home en UN único HTML autocontenido
(JS, CSS y fuentes incrustados), para compartirla sin servidor.
Uso: python3 scripts/build-preview.py  ->  preview/home.html
No afecta al build normal del proyecto.
"""
import base64, json, os, re, shutil, subprocess

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# Build temporal dentro del proyecto: los módulos se resuelven desde ../../node_modules.
tmp = f"{ROOT}/.preview-build"
shutil.rmtree(tmp, ignore_errors=True)
shutil.copytree(ROOT, f"{tmp}/p", ignore=shutil.ignore_patterns(".next", "out", ".git", "preview", "node_modules", ".preview-build", "scripts"))
cfg = f"{tmp}/p/next.config.ts"
s = open(cfg).read()
s = re.sub(r"\n  images: \{[^}]*\},", "", s, flags=re.S)
s = s.replace("poweredByHeader: false,", 'poweredByHeader: false,\n  output: "export",\n  images: { unoptimized: true },')
open(cfg, "w").write(s)
for f in ("sitemap.ts", "robots.ts"):
    os.remove(f"{tmp}/p/src/app/{f}")
subprocess.run(["npx", "next", "build"], cwd=f"{tmp}/p", check=True, env={**os.environ, "NEXT_TELEMETRY_DISABLED": "1"}, stdout=subprocess.DEVNULL)

out = f"{tmp}/p/out"
os.chdir(out)
h = open("index.html").read()
cd = "_next/static/chunks"

def css_inline(m):
    href = m.group(1); css = open(href.lstrip("/")).read()
    def font(mm):
        p = os.path.normpath(os.path.join(os.path.dirname(href.lstrip("/")), mm.group(1)))
        return "url(data:font/woff2;base64,%s)" % base64.b64encode(open(p, "rb").read()).decode()
    return "<style>%s</style>" % re.sub(r"url\((\.\./media/[^)]+\.woff2)\)", font, css)

h = re.sub(r'<link rel="stylesheet" href="([^"]+)"[^>]*/>', css_inline, h)
h = re.sub(r'<link rel="(preload|canonical)"[^>]*/>', "", h)
srcs = re.findall(r'<script src="([^"]+)"([^>]*)></script>', h)
h = re.sub(r'<script src="[^"]+"[^>]*></script>', "", h)
poly = [s for s, a in srcs if "noModule" in a]
allc = ["/" + cd + "/" + f for f in sorted(os.listdir(cd)) if f.endswith(".js") and "/" + cd + "/" + f not in poly]
runtime = [c for c in allc if "turbopack-" in c]
order = [s for s, a in srcs if "noModule" not in a and "turbopack-" not in s]
order += [c for c in allc if c not in order and c not in runtime] + runtime  # runtime al final

PREFIX = '"object"==typeof document?document.currentScript:void 0'
parts = []
for s in order:
    js = open(s.lstrip("/")).read().replace(PREFIX, "{getAttribute:function(){return %s},src:%s}" % (json.dumps(s), json.dumps(s)))
    js = re.sub(r'function (\w)\(\)\{let e=document\.currentScript;if\(!\(e instanceof HTMLScriptElement\)\).*?return t\.slice\(0,n\)\}', r'function \1(){return""}', js, flags=re.S)
    js = re.sub(r"//# sourceMappingURL=\S+", "", js).replace("</script", "<\\/script")
    parts.append("<script>%s</script>" % js)

HEAD_GUARD = r"""<script>(function(){
function inl(el){if(!el||!el.tagName)return false;var u=el.tagName==='SCRIPT'?el.getAttribute('src'):el.tagName==='LINK'?el.getAttribute('href'):null;return !!u&&u.indexOf('/_next/static/')!==-1;}
function fake(el){setTimeout(function(){el.dispatchEvent(new Event('load'))},0);return el;}
var ap=Node.prototype.appendChild,ib=Node.prototype.insertBefore;
Node.prototype.appendChild=function(el){return inl(el)?fake(el):ap.call(this,el)};
Node.prototype.insertBefore=function(el,r){return inl(el)?fake(el):ib.call(this,el,r)};
var f=window.fetch;window.fetch=function(i,o){var u=typeof i==='string'?i:(i&&i.url)||'';try{if(new URL(u,location.href).origin===location.origin)return new Promise(function(){});}catch(e){}return f.apply(this,arguments);};
})();</script>"""
LINK_GUARD = r"""<script>(function(){var t;function toast(){var el=document.getElementById('preview-toast');
if(!el){el=document.createElement('div');el.id='preview-toast';el.setAttribute('role','status');el.style.cssText='position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:100;background:#23221f;color:#f5f3ee;font:14px/1.4 var(--font-sans),system-ui,sans-serif;padding:12px 18px;border-radius:999px;opacity:0;transition:opacity .4s;max-width:calc(100vw - 40px);text-align:center';document.body.appendChild(el);}
el.textContent='Vista previa de la Home: esta página aún no está incluida.';requestAnimationFrame(function(){el.style.opacity='1'});clearTimeout(t);t=setTimeout(function(){el.style.opacity='0'},2400);}
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;var h=a.getAttribute('href');if(h&&h.charAt(0)==='/'){e.preventDefault();e.stopPropagation();toast();}},true);})();</script>"""

i = h.index("<head>") + len("<head>")
h = h[:i] + HEAD_GUARD + h[i:]
h = h.replace("</body>", LINK_GUARD + "".join(parts) + "</body>")
os.makedirs(f"{ROOT}/preview", exist_ok=True)
open(f"{ROOT}/preview/home.html", "w").write(h)
shutil.rmtree(tmp, ignore_errors=True)
print(f"preview/home.html  {len(h)/1e6:.2f} MB")
