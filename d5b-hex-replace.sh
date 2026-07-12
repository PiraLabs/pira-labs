#!/bin/bash
set -e

cd "$(dirname "$0")"

echo "=== D5b: tealMid / emberDeep / taupe → CSS vars ==="

FILES=$(grep -rl '#1A5568\|#C4421A\|#c4421a\|#b0a596\|#B0A596\|#1a5568' \
  app/ components/ lib/ \
  --include="*.tsx" --include="*.ts" \
  | grep -v "NodeSystem.tsx" \
  | sort)

echo "Arquivos encontrados:"
echo "$FILES"
echo ""

TOTAL_SUB=0

while IFS= read -r FILE; do
  [[ -z "$FILE" ]] && continue

  BEFORE=$(grep -oE '#(1A5568|1a5568|C4421A|c4421a|b0a596|B0A596)' "$FILE" | wc -l)

  sed -i \
    -e 's/\[#1A5568\]/tealMid/g' \
    -e 's/\[#1a5568\]/tealMid/g' \
    -e 's/\[#C4421A\]/emberDeep/g' \
    -e 's/\[#c4421a\]/emberDeep/g' \
    -e 's/\[#b0a596\]/taupe/g' \
    -e 's/\[#B0A596\]/taupe/g' \
    "$FILE"

  sed -i \
    -e 's/#1A5568/var(--color-teal-mid)/g' \
    -e 's/#1a5568/var(--color-teal-mid)/g' \
    -e 's/#C4421A/var(--color-ember-deep)/g' \
    -e 's/#c4421a/var(--color-ember-deep)/g' \
    -e 's/#b0a596/var(--color-taupe)/g' \
    -e 's/#B0A596/var(--color-taupe)/g' \
    "$FILE"

  AFTER=$(grep -oE '#(1A5568|1a5568|C4421A|c4421a|b0a596|B0A596)' "$FILE" | wc -l)
  SUB=$((BEFORE - AFTER))
  TOTAL_SUB=$((TOTAL_SUB + SUB))
  echo "✓ $FILE — $SUB substituições ($AFTER restante)"
done <<< "$FILES"

echo ""
echo "=== Total D5b: $TOTAL_SUB substituições ==="
echo ""
echo "=== Verificação: hex inesperado após D5b ==="
grep -rn '#[0-9a-fA-F]\{6\}' app/ components/ lib/ --include="*.tsx" --include="*.ts" \
  | grep -v "NodeSystem.tsx" \
  | grep -vE '#(000000)' \
  | head -20 \
  || echo "Nenhum hex inesperado — D5 completo."
