# Edberg N. Almeida — Fisioterapia Domiciliar (Deploy na Vercel)

Esta pasta (`vercel-deploy`) contém todos os arquivos completos do projeto prontos para deploy na **Vercel** (React + Vite + Tailwind CSS).

## Opção 1: Deploy rápido pelo GitHub + Vercel (Recomendado)
1. Suba o conteúdo desta pasta `vercel-deploy` para um repositório no GitHub (ou use a raiz do projeto).
2. Acesse [vercel.com/new](https://vercel.com/new) e importe o repositório.
3. A Vercel detectará automaticamente pelo `vercel.json`:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Clique em **Deploy**. Nenhuma variável de ambiente é necessária.

## Opção 2: Deploy direto pela linha de comando (Vercel CLI)
Dentro desta pasta, execute:
```bash
npm install
npx vercel --prod
```

## Build local (opcional)
```bash
npm install
npm run build
```
O site compilado será gerado na pasta `dist/`.
