"""
Convierte el export bilingüe en una copia que funciona servida desde
CUALQUIER ruta, no solo desde la raíz de un dominio.

Se usa solo para la VISTA PREVIA (artifact, zip, abrir desde disco). El
despliegue real no necesita nada de esto: ahí basta con subir el export
tal cual, porque las rutas absolutas y el basePath /ca ya son correctos.

Qué hace:
  · `_next` → `assets`: el servidor de artifacts reserva los nombres que
    empiezan por guion bajo, así que no puede servir `_next`.
  · Las rutas absolutas de assets e imágenes pasan a relativas.
  · Cada HTML calcula su propio <base> en el navegador, a partir de su
    profundidad, de modo que da igual bajo qué subcarpeta se sirva.
  · Con <base>, los enlaces de ancla (#seccion) apuntarían fuera de la
    página y los de navegación a la raíz del dominio: un script los
    intercepta y los resuelve contra la base calculada.

Uso:  python3 scripts/empaquetar-preview.py <directorio>
"""
import os
import re
import shutil
import sys

GUARD = """<script>
/* Copia estática navegable: los enlaces cargan su HTML directamente y se
   bloquean las precargas del enrutador, que aquí no existen. */
(function(){
  function target(u){
    var h = u.indexOf('#'), hash = h >= 0 ? u.slice(h) : '', path = h >= 0 ? u.slice(0, h) : u;
    path = path.replace(/^\\//, '');
    if (path === '' ) path = 'index.html';
    else if (path.endsWith('/')) path += 'index.html';
    else if (path.indexOf('.') === -1) path += '/index.html';
    return path + hash;
  }
  document.addEventListener('click', function(e){
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var href = a.getAttribute('href');
    if (!href) return;
    if (href.charAt(0) === '#') {           // ancla dentro de la misma página
      e.preventDefault();
      var el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    if (href.charAt(0) !== '/') return;      // externo o ya relativo
    e.preventDefault(); e.stopPropagation();
    window.location.href = target(href);
  }, true);
  var f = window.fetch;
  window.fetch = function(i, o){
    var u = typeof i === 'string' ? i : (i && i.url) || '';
    try {
      var p = new URL(u, location.href);
      if (p.origin === location.origin && (/\\.txt$/.test(p.pathname) || p.search.indexOf('_rsc') !== -1))
        return new Promise(function(){});
    } catch (err) {}
    return f.apply(this, arguments);
  };
})();
</script>"""

root = os.path.abspath(sys.argv[1])
os.chdir(root)


def walk(ext):
    for dirpath, _, files in os.walk("."):
        for fn in files:
            if fn.endswith(ext):
                yield os.path.normpath(os.path.join(dirpath, fn))


# 1. Nombres reservados: `_next` pasa a `assets`, el resto desaparece.
renamed = []
for dirpath, dirnames, _ in list(os.walk(".")):
    for d in list(dirnames):
        if d == "_next":
            src, dst = os.path.join(dirpath, d), os.path.join(dirpath, "assets")
            shutil.rmtree(dst, ignore_errors=True)
            os.rename(src, dst)
            renamed.append(os.path.normpath(src))
for dirpath, dirnames, files in list(os.walk(".", topdown=True)):
    for d in list(dirnames):
        if d.startswith("_"):
            shutil.rmtree(os.path.join(dirpath, d), ignore_errors=True)
            dirnames.remove(d)  # no recorrer lo que se acaba de borrar
    for fn in files:
        if fn.startswith("_"):
            f = os.path.join(dirpath, fn)
            if os.path.exists(f):
                os.remove(f)
print("carpetas _next renombradas:", len(renamed))

# 2. Las referencias a /_next/ (también /ca/_next/) siguen al cambio.
#    Se tocan HTML, JS y CSS: los chunks se referencian entre sí.
for ext in (".html", ".js", ".css", ".json", ".txt"):
    for path in walk(ext):
        try:
            s = open(path, encoding="utf-8", errors="surrogateescape").read()
        except OSError:
            continue
        if "/_next/" in s:
            s = s.replace("/_next/", "/assets/")
            open(path, "w", encoding="utf-8", errors="surrogateescape").write(s)

# 3. HTML: assets e imágenes a rutas relativas + <base> calculado + guard.
#    Los enlaces de navegación se dejan absolutos a propósito: de eso se
#    encarga el guard, que les añade el index.html que falta.
abs_prefixes = ["assets/", "images/", "ca/assets/", "ca/images/"]
n = 0
for path in walk(".html"):
    # os.path.normpath ya ha quitado el "./", así que la profundidad es
    # directamente el número de separadores: "index.html" → 0,
    # "ca/adultos/autoestima/index.html" → 3.
    depth = path.replace("\\", "/").count("/")
    s = open(path, encoding="utf-8").read()
    for pref in abs_prefixes:
        s = s.replace('"/' + pref, '"' + pref).replace("'/" + pref, "'" + pref)
    base = (
        "<script>(function(){var p=location.pathname;"
        'if(!/\\/$/.test(p)&&!/\\.[a-z0-9]+$/i.test(p))p+="/";'
        'var a=p.split("/");a.pop();'
        "for(var i=0;i<" + str(depth) + ";i++)a.pop();"
        "document.write('<base href=\"'+(a.join(\"/\")+\"/\")+'\">');})();</script>"
    )
    s = s.replace("<head>", "<head>" + base + GUARD, 1)
    open(path, "w", encoding="utf-8").write(s)
    n += 1
print("html reescritos:", n)

# 4. JS: la ruta base de los chunks pasa a relativa; el <base> la reancla.
j = 0
for path in walk(".js"):
    s = open(path, encoding="utf-8", errors="surrogateescape").read()
    o = s
    # También las imágenes: los componentes cliente llevan su `src`
    # dentro del JS, no solo en el HTML.
    for pref in ("assets/", "ca/assets/", "images/", "ca/images/"):
        s = s.replace('"/' + pref, '"' + pref).replace("'/" + pref, "'" + pref)
    if s != o:
        open(path, "w", encoding="utf-8", errors="surrogateescape").write(s)
        j += 1
print("js reescritos:", j)

# 5. CSS: sus URL se resuelven contra la hoja, que vive en assets/static/chunks/.
c = 0
for path in walk(".css"):
    s = open(path, encoding="utf-8").read()
    o = re.sub(r"/?(?:ca/)?assets/static/media/", "../media/", s)
    if o != s:
        open(path, "w", encoding="utf-8").write(o)
        c += 1
print("css reescritos:", c)
