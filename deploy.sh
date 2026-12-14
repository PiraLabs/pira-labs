#!/bin/bash
# Publica o site: salva no git, sincroniza com o GitHub e sobe na Vercel.
# Uso: ./deploy.sh "mensagem do commit"
set -e

if [ -z "$1" ]; then
  echo "Falta a mensagem. Uso: ./deploy.sh \"descrição da mudança\""
  exit 1
fi

git add -A
if git diff --cached --quiet; then
  echo "Nada novo para salvar. Seguindo com a sincronização."
else
  git commit -m "$1"
fi

# Traz o que o outro publicou. Se houver conflito, o script para aqui
# e nada vai ao ar: resolva o conflito e rode de novo.
git pull --rebase origin rebuild-v2

git push origin rebuild-v2
npx vercel --prod --yes
curl -s -L -X POST -o /dev/null -w "IndexNow: %{http_code}\n" \
  "https://piralabs.com.br/api/indexnow"
