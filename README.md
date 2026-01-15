# 🌸 Guia da Beleza Express

Landing page criada com Next.js para apresentar o método rápido de maquiagem leve e natural do Guia da Beleza Express.

## ✨ Visão geral

- Hero persuasivo com CTA imediato
- Seções destacando público, benefícios reais, bônus e garantia
- Card de oferta com ancoragem de preço e CTA direcionando para checkout
- Layout responsivo com tipografia editorial e cores suaves inspiradas em beleza & skincare

## 🚀 Stack

- [Next.js 16 (App Router)](https://nextjs.org)
- TypeScript
- CSS Modules
- Fonts otimizadas via `next/font`

## 🧑‍💻 Desenvolvimento

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000` para visualizar o site em desenvolvimento.

### Qualidade

```bash
npm run lint
npm run build
```

## 📦 Deploy

Este projeto está pronto para deploy na Vercel:

```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-a7f8ecef
```

Após a publicação, valide com:

```bash
curl https://agentic-a7f8ecef.vercel.app
```

## 🔗 Ajustes

- Atualize `checkoutUrl` em `src/app/page.tsx` com o link real de pagamento.
- Personalize identidade visual ou textos conforme necessário.
