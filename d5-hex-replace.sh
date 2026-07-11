#!/bin/bash
set -e

cd "$(dirname "$0")"

FILES=(
  "app/antes-pira/arquivo/page.tsx"
  "app/antes-pira/page.tsx"
  "app/como-pensamos/page.tsx"
  "app/contato/page.tsx"
  "app/cookies/page.tsx"
  "app/creative-business-turnaround/page.tsx"
  "app/crescimento-sem-margem/page.tsx"
  "app/diagnostico-empresa-servicos/page.tsx"
  "app/en/creative-business-turnaround/page.tsx"
  "app/faisca/c-level-as-a-service/page.tsx"
  "app/faisca/imersao-em-ia/page.tsx"
  "app/faisca/page.tsx"
  "app/glossario/antes-da-crise/page.tsx"
  "app/glossario/creative-business-turnaround/page.tsx"
  "app/glossario/janela-de-oportunidade/page.tsx"
  "app/glossario/page.tsx"
  "app/layout.tsx"
  "app/newsletter/confirmado/page.tsx"
  "app/newsletter/page.tsx"
  "app/page.tsx"
  "app/podcast/page.tsx"
  "app/politica-privacidade/page.tsx"
  "app/sobre/page.tsx"
  "app/termos/page.tsx"
  "components/home/CBTSection.tsx"
  "components/home/EditorialSection.tsx"
  "components/home/FAQSection.tsx"
  "components/home/FaiscaSection.tsx"
  "components/home/FinalCTASection.tsx"
  "components/home/FoundersSection.tsx"
  "components/home/HeroSVGClient.tsx"
  "components/home/HeroSection.tsx"
  "components/home/ManifestoSection.tsx"
  "components/home/ProofsSection.tsx"
  "components/home/SignalsSection.tsx"
  "components/home/SystemSection.tsx"
  "components/shared/Breadcrumbs.tsx"
  "components/shared/CTAButton.tsx"
  "components/shared/ClientBenefits.tsx"
  "components/shared/CookieBanner.tsx"
  "components/shared/FilloutEmbed.tsx"
  "components/shared/FinalCTA.tsx"
  "components/shared/Footer.tsx"
  "components/shared/Header.tsx"
  "components/shared/MediaKit.tsx"
  "components/shared/MobileMenu.tsx"
  "components/shared/NewsletterForm.tsx"
  "components/shared/PageHeader.tsx"
)

echo "=== D5 hex replace — iniciando ==="
TOTAL_SUB=0

for FILE in "${FILES[@]}"; do
  if [[ ! -f "$FILE" ]]; then
    echo "SKIP (não encontrado): $FILE"
    continue
  fi

  BEFORE=$(grep -oE '#(05262e|05262E|004757|e8e0d6|E8E0D6|F5F5F2|f5f5f2|eb5c2e|EB5C2E)' "$FILE" | wc -l)

  sed -i \
    -e 's/\[#05262e\]/ink/g' \
    -e 's/\[#05262E\]/ink/g' \
    -e 's/\[#004757\]/teal/g' \
    -e 's/\[#e8e0d6\]/sand/g' \
    -e 's/\[#E8E0D6\]/sand/g' \
    -e 's/\[#F5F5F2\]/white/g' \
    -e 's/\[#f5f5f2\]/white/g' \
    -e 's/\[#eb5c2e\]/ember/g' \
    -e 's/\[#EB5C2E\]/ember/g' \
    "$FILE"

  sed -i \
    -e 's/#05262e/var(--color-ink)/g' \
    -e 's/#05262E/var(--color-ink)/g' \
    -e 's/#004757/var(--color-teal)/g' \
    -e 's/#e8e0d6/var(--color-sand)/g' \
    -e 's/#E8E0D6/var(--color-sand)/g' \
    -e 's/#F5F5F2/var(--color-white)/g' \
    -e 's/#f5f5f2/var(--color-white)/g' \
    -e 's/#eb5c2e/var(--color-ember)/g' \
    -e 's/#EB5C2E/var(--color-ember)/g' \
    "$FILE"

  AFTER=$(grep -oE '#(05262e|05262E|004757|e8e0d6|E8E0D6|F5F5F2|f5f5f2|eb5c2e|EB5C2E)' "$FILE" | wc -l)
  SUB=$((BEFORE - AFTER))
  TOTAL_SUB=$((TOTAL_SUB + SUB))
  echo "✓ $FILE — $SUB substituições ($AFTER hex substituível restante)"
done

echo ""
echo "=== Total substituído: $TOTAL_SUB ==="
echo ""
echo "=== Hex mantidos intencionalmente (sem CSS var) ==="
grep -rn '#1A5568\|#C4421A\|#b0a596\|#1a5568\|#c4421a' "${FILES[@]}" 2>/dev/null | wc -l
echo "ocorrências de tealMid/emberDeep/taupe (esperado)"
echo ""
echo "=== Verificação: hex inesperado nos arquivos processados ==="
grep -rn '#[0-9a-fA-F]\{6\}' "${FILES[@]}" 2>/dev/null \
  | grep -vE '#(1A5568|1a5568|C4421A|c4421a|b0a596|B0A596|000000)' \
  | head -20 \
  || echo "Nenhum hex inesperado — tudo limpo."
