#!/usr/bin/env bash
# Comunica las ramas. El tronco es "programa"; las hijas son las que figuran en programa/programa.json.
#   programa/ramas.sh estado   qué hija está al día y cuál tocó archivos del tronco
#   programa/ramas.sh bajar    lleva lo último del tronco a cada hija (merge) y lo sube
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"
TRONCO=programa
COMUN=(programa/programa.json programa/ramas.sh css/programa.css css/programa-pagina.css js/programa.js js/programa-datos.js programa.html)
hijas() { git show "$TRONCO:programa/programa.json" | python3 -c 'import json,sys;[print(o["rama"]) for o in json.load(sys.stdin)["opciones"].values() if o["rama"]]'; }
estado() {
  for r in $(hijas); do
    git rev-parse -q --verify "$r" >/dev/null || { echo "$r: no existe en esta copia"; continue; }
    base=$(git merge-base "$TRONCO" "$r")
    atras=$(git rev-list --count "$r..$TRONCO")
    tocados=$(git diff --name-only "$base" "$r" -- "${COMUN[@]}" | tr '\n' ' ')
    printf '%s: %s' "$r" "$([ "$atras" = 0 ] && echo 'al día' || echo "le faltan $atras cambios del tronco")"
    [ -n "$tocados" ] && printf ', y cambió archivos comunes: %s' "$tocados"
    echo
  done
}
bajar() {
  [ -z "$(git status --porcelain)" ] || { echo "Hay cambios sin guardar. Hacé commit y probá de nuevo."; exit 1; }
  actual=$(git branch --show-current)
  trap 'git switch -q "$actual"' EXIT
  for r in $(hijas); do
    git rev-parse -q --verify "$r" >/dev/null || { echo "$r: no existe en esta copia"; continue; }
    git switch -q "$r"
    if git merge --no-edit -q "$TRONCO" >/dev/null 2>&1; then git push -q origin "$r"; echo "$r: al día"
    else echo "$r: choca con el tronco en $(git diff --name-only --diff-filter=U | tr '\n' ' '). No la toqué."; git merge --abort; fi
  done
}
case "${1:-estado}" in estado) estado;; bajar) bajar;; *) echo "Uso: programa/ramas.sh estado | bajar"; exit 2;; esac
