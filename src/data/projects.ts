import type { StaticImageData } from "next/image";
import acessamapa from "@/assets/projects/acessamapa.webp";
import auditor from "@/assets/projects/auditor.webp";
import caderno from "@/assets/projects/caderno.webp";
import cinesearch from "@/assets/projects/cinesearch.webp";
import futebol from "@/assets/projects/futebol.webp";
import salesApi from "@/assets/projects/sales-api.webp";

export type Project = {
  slug: string;
  name: string;
  description: string;
  proof?: string;
  stack: string[];
  repository: string;
  demo?: string;
  demoNote?: string;
  image: StaticImageData;
  imageAlt: string;
};

export const featuredProjects: Project[] = [
  {
    slug: "sales-api",
    proof: "131 testes automatizados, parte deles executada em PostgreSQL real com Testcontainers.",
    name: "Sales API",
    description: "API REST para registro de vendas, com relatórios de desempenho por vendedor e de produtos mais vendidos em cada período.",
    stack: ["Java 21", "Spring Boot", "PostgreSQL", "Docker"],
    repository: "https://github.com/lucasppinheiro/sales-api",
    demo: "https://sales-api-production-70b4e5a1.up.railway.app/swagger-ui/index.html",
    image: salesApi,
    imageAlt: "Documentação Swagger da Sales API com as rotas de produtos e vendedores",
  },
  {
    slug: "acessamapa",
    proof: "Testes de ponta a ponta com Playwright, verificação de acessibilidade com axe e cobertura mínima de 80%.",
    name: "AcessaMapa",
    description: "Mapa colaborativo para consulta e avaliação da acessibilidade de locais da cidade, como a presença de rampas e banheiros adaptados.",
    stack: ["React", "Express", "MongoDB", "Playwright"],
    repository: "https://github.com/lucasppinheiro/mapa-acessibilidade",
    demo: "https://acessamapa.onrender.com",
    demoNote: "Hospedagem gratuita: o primeiro acesso pode levar até 1 minuto.",
    image: acessamapa,
    imageAlt: "Tela do AcessaMapa com a busca e a lista de locais e seus recursos de acessibilidade",
  },
  {
    slug: "auditor-de-documentos",
    proof: "Alertas baseados em 13 regras explicáveis; a IA apenas preenche campos ausentes.",
    name: "Auditor de Documentos",
    description: "Análise de documentos que identifica inconsistências para revisão humana e indica a origem de cada informação.",
    stack: ["Next.js", "TypeScript", "Zod", "Playwright"],
    repository: "https://github.com/lucasppinheiro/auditor-documentos-ia",
    demo: "https://auditor-documentos-ia.vercel.app",
    image: auditor,
    imageAlt: "Painel do Auditor de Documentos com a revisão atual e os números da avaliação",
  },
  {
    slug: "futebol-dashboard",
    proof: "Dados publicados somente após testes automatizados e conferência com o site ge.globo.",
    name: "Futebol Dashboard",
    description: "Jogos, classificação e artilharia do Brasileirão, com dados da CBF atualizados automaticamente durante o campeonato.",
    stack: ["Python", "Flask", "JavaScript", "GitHub Actions"],
    repository: "https://github.com/lucasppinheiro/futebol-dashboard",
    demo: "https://futebol-dashboard.vercel.app/",
    image: futebol,
    imageAlt: "Temporada 2026 no Futebol Dashboard, com o campeão, os gols por rodada e a tabela",
  },
];

export const otherProjects: Project[] = [
  {
    slug: "cinesearch",
    name: "CineSearch",
    description: "Busca de filmes e séries com filtros, trailers e recomendações, com dados do TMDB.",
    stack: ["React", "TypeScript", ".NET 10", "Docker"],
    repository: "https://github.com/lucasppinheiro/cinesearch",
    demo: "https://cinesearch-jet.vercel.app",
    demoNote: "Hospedagem gratuita: no primeiro acesso, os filmes podem levar até 1 minuto para aparecer.",
    image: cinesearch,
    imageAlt: "Página inicial do CineSearch com busca, filtros e filmes em alta",
  },
  {
    slug: "caderno-de-receitas",
    name: "Caderno de Receitas",
    description: "Catálogo de receitas brasileiras com busca e filtros, disponível também sem conexão com a internet.",
    stack: ["React", "TypeScript", "PWA", "Vitest"],
    repository: "https://github.com/lucasppinheiro/caderno-de-receitas",
    demo: "https://lucasppinheiro.github.io/caderno-de-receitas/",
    image: caderno,
    imageAlt: "Página inicial do Caderno de Receitas",
  },
];
