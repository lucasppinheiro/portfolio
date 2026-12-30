# Portfólio de Lucas Pinheiro

[![Deploy](https://github.com/lucasppinheiro/portfolio/actions/workflows/deploy-pages.yml/badge.svg?branch=main)](https://github.com/lucasppinheiro/portfolio/actions/workflows/deploy-pages.yml)

Site construído com **Next.js**, **TypeScript** e **Tailwind CSS**. É exportado estaticamente e reúne aplicações web, APIs, automações e projetos de dados.

## Site

[Acesse o portfólio publicado](https://lucasppinheiro.github.io/portfolio/)

## Objetivo

Apresentar projetos full stack, APIs e automações, com contexto técnico suficiente para facilitar a avaliação por recrutadores e pessoas desenvolvedoras.

## Destaques

- Interface responsiva e navegação por seções.
- Projetos apresentados com print, destaques técnicos, stack e links para demonstração e código.
- Imagem de prévia para compartilhamento no LinkedIn e em outras redes.
- Export estático otimizado para publicação no GitHub Pages.

## Stack

- Next.js 16 com App Router e export estático
- React 19 e TypeScript
- Tailwind CSS 4
- Lucide React
- GitHub Pages via workflow manual/automático no push da branch `main`

## Desenvolvimento

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

## Build de produção

```bash
npm run lint
npm run build
```

O resultado é gerado em `out/`. Para o GitHub Pages, a configuração aplica automaticamente o caminho `/portfolio` durante o build do workflow.

## Deploy

O deploy é executado pelo GitHub Actions a cada push na branch `main` e publica a versão estática no [GitHub Pages](https://lucasppinheiro.github.io/portfolio/).

## Estrutura

```text
src/
  app/          rotas, layout e estilos globais
  components/   componentes reutilizáveis da interface
  assets/       prints dos projetos
  data/         conteúdo tipado dos projetos
```

## Projetos em destaque

- [AcessaMapa](https://acessamapa.onrender.com): plataforma colaborativa de acessibilidade urbana com React, Express e MongoDB. [Código](https://github.com/lucasppinheiro/mapa-acessibilidade)
- [Sales API](https://sales-api-production-70b4e5a1.up.railway.app/swagger-ui/index.html): API REST em Java e Spring Boot para vendas, produtos e relatórios. [Código](https://github.com/lucasppinheiro/sales-api)
- [Auditor de Documentos](https://auditor-documentos-ia.vercel.app): revisão documental com regras explicáveis e proveniência por campo. [Código](https://github.com/lucasppinheiro/auditor-documentos-ia)
- [Futebol Dashboard](https://futebol-dashboard.vercel.app/): dashboard do Brasileirão com dados oficiais atualizados nos horários de jogo. [Código](https://github.com/lucasppinheiro/futebol-dashboard)

Outros projetos: [CineSearch](https://cinesearch-jet.vercel.app) ([código](https://github.com/lucasppinheiro/cinesearch)) e [Caderno de Receitas](https://lucasppinheiro.github.io/caderno-de-receitas/) ([código](https://github.com/lucasppinheiro/caderno-de-receitas)).
