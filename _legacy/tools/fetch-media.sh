#!/bin/bash
# Snapshot of the original WordPress media (logo, photos, partner logos, company profile).
# Usage: bash _legacy/tools/fetch-media.sh <project-root>
set -u
ROOT="${1:?project root required}"
UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36"
B="https://lex-resolvo.com/wp-content/uploads"

list=(
  2024/02/WEbsite-logo.png 2024/02/cropped-WEbsite-logo.png 2026/12/1-mustafa-portrait.png
  2026/10/About1.jpg 2024/03/About1.jpg 2024/02/Bg.jpg 2024/03/Services21.jpg 2024/03/UAE-1.jpg
  2024/02/Dispute-Resolution-main.jpg 2024/02/image.jpg 2024/03/Half.png
  2024/02/UK.jpg 2024/02/KSA.jpg 2024/02/Kuwait.jpg 2024/02/Qatar.jpg 2024/02/Egypt.jpg
  2024/02/Oman.jpg 2024/02/Bahrain.jpg 2024/02/India.jpg
  2024/03/banking.jpg 2024/03/Commercial.jpg 2024/03/Corporete.jpg 2024/03/Data-protection.jpg
  2024/03/Distprut-resolution.jpg 2024/03/Employment.jpg 2024/03/engginerring-constraction.jpg
  2024/03/Finacial-crime.jpg 2024/03/Finacial-Services.jpg 2024/03/ICT.jpg 2024/03/Insurance.jpg
  2024/03/Intelligent-Property.jpg 2024/03/Intenatinal-Arbition.jpg 2024/03/Matrine.jpg
  2024/03/Real-Estate.jpg 2024/03/Regulatery.jpg 2024/03/tax.jpg 2024/03/TMT.jpg 2024/03/3.4.jpg
  2024/03/S1.png 2024/03/S222.png 2024/03/S3.png 2024/03/S444.png 2024/03/S55.png 2024/03/S6.png 2024/03/S7.png
  2026/11/Corporate-Profile.pdf
)
for i in 1-1 2-1 3-1 4-2 5-1 6-1 7-1; do list+=("2024/02/$i.jpg"); done
for i in $(seq 1 47); do [ "$i" = 3 ] || list+=("2024/03/$i.jpg"); done
for i in $(seq 1 18); do list+=("2024/03/$i.png"); done

ok=0; fail=0
for rel in "${list[@]}"; do
  name="${rel//\//_}"
  d="$ROOT/_legacy/media/$name"
  mkdir -p "$d"
  code=$(curl -sS -L -m 90 -A "$UA" -o "$d/$(basename "$rel")" -w "%{http_code}" "$B/$rel")
  if [ "$code" = 200 ]; then ok=$((ok+1)); else fail=$((fail+1)); echo "FAIL $code $rel"; fi
done
echo "ok=$ok fail=$fail"
