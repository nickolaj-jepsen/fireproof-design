#!/usr/bin/env bash
# Rebuilds fonts/ from the two sources: Source Serif 4 as Fontsource ships it, and OpenMono cut down to
# Latin, punctuation, arrows, box drawing and the signs a terminal shows. Run it by hand after a font update; the
# output is committed.
# Usage: scripts/fonts.sh <folder with OpenMonoNerd-{Regular,Bold}.ttf and OFL.txt somewhere below it>
set -euo pipefail
cd "$(dirname "$0")/.."
mono=${1:?the OpenMono package folder}
serif=node_modules/@fontsource-variable/source-serif-4
mkdir -p fonts
for style in normal italic; do
  for set in latin latin-ext; do
    install -m644 "$serif/files/source-serif-4-$set-opsz-$style.woff2" fonts/
  done
done
install -m644 "$serif/LICENSE" fonts/LICENSE-source-serif-4.txt
install -m644 "$(find "$mono" -name OFL.txt | head -1)" fonts/LICENSE-openmono.txt
# Without U+276F, the prompt sign: this build takes it from Hack, which has a license of its own (NERD-FONTS.md in
# the folder).
unicodes='U+20-7E,U+A0-17F,U+2C6,U+2DA,U+2DC,U+2010-2027,U+2030-203A,U+2044,U+20AC,U+2122,U+2190-2199,U+21B5,U+2212,U+2248,U+2260,U+2264-2265,U+23CE,U+23F5,U+23F8,U+2500-257F,U+2580-259F,U+25A0-25A1,U+25B2,U+25B6,U+25BC,U+25CB,U+25CF,U+2713,U+2717'
expr='with import (builtins.getFlake "nixpkgs") {}; python3.withPackages (p: [p.fonttools p.brotli])'
for weight in Regular Bold; do
  nix shell --impure --expr "$expr" -c pyftsubset "$(find "$mono" -name "OpenMonoNerd-$weight.ttf")" \
    --unicodes="$unicodes" --layout-features='ccmp,locl,zero,mark' --no-hinting --desubroutinize \
    --flavor=woff2 --output-file="fonts/openmono-${weight,,}.woff2"
done
ls -l fonts
