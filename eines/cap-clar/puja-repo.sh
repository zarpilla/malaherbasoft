#!/bin/bash
# Posa al dia la còpia pública de Cap clar (github.com/zarpilla/cap-clar) amb el que hi ha a l'últim commit d'aquest repositori.
set -euo pipefail
cd "$(git -C "$(dirname "$0")" rev-parse --show-toplevel)"
D=$(mktemp -d); trap 'rm -rf "$D"' EXIT
git clone -q git@github.com:zarpilla/cap-clar.git "$D/r"
find "$D/r" -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +
git archive HEAD public/cap-clar eines/cap-clar cap-clar-servidor | tar -x -C "$D/r"
mv "$D/r/eines/cap-clar/README-repo.md" "$D/r/README.md"; rm "$D/r/eines/cap-clar/puja-repo.sh"
M=$(git log -1 --format=%B -- public/cap-clar eines/cap-clar cap-clar-servidor)
cd "$D/r"; git add -A
git diff --cached --quiet && { echo "ja és al dia"; exit 0; }
git -c user.name=zarpilla -c user.email=zarpilla@users.noreply.github.com commit -qm "$M"
git push -q origin HEAD:main; echo "pujat: $(git rev-parse --short HEAD)"
