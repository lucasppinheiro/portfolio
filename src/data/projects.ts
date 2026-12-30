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
  category: string;
  description: string;
  highlights: string[];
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
    slug: "acessamapa",
    proof: "Testes de ponta a ponta com Playwright, checagem de acessibilidade com axe e cobertura mínima de 80%.",
    name: "AcessaMapa",
    category: "Full stack com Node.js",
    description: "Mapa colaborativo em que qualquer pessoa consulta e avalia a acessibilidade de lugares da cidade, como rampas e banheiros adaptados.",
    highlights: [
      "Login com JWT e permissões por perfil; novas contribuições passam por moderação.",
      "Testes unitários, de integração e E2E com Playwright e axe, com cobertura mínima de 80%.",
      "Contrato OpenAPI validado no CI antes de cada publicação.",
    ],
    stack: ["React", "Express", "MongoDB", "Playwright"],
    repository: "https://github.com/lucasppinheiro/mapa-acessibilidade",
    demo: "https://acessamapa.onrender.com",
    demoNote: "Hospedagem gratuita: a primeira abertura pode levar até 1 minuto.",
    image: acessamapa,
    imageAlt: "Tela do AcessaMapa com a busca e a lista de locais e seus recursos de acessibilidade",
  },
  {
    slug: "sales-api",
    proof: "131 testes automatizados, parte deles rodando em um PostgreSQL real com Testcontainers.",
    name: "Sales API",
    category: "Back-end com Java",
    description: "API para registrar vendas e descobrir quem vendeu mais e quais produtos mais saíram em um período.",
    highlights: [
      "131 testes automatizados, incluindo testes em PostgreSQL real com Testcontainers.",
      "Banco versionado com Flyway e documentação interativa no Swagger.",
      "CI no GitHub Actions que sobe a aplicação com Docker e confere os relatórios.",
    ],
    stack: ["Java 21", "Spring Boot", "PostgreSQL", "Docker"],
    repository: "https://github.com/lucasppinheiro/sales-api",
    demo: "https://sales-api-production-70b4e5a1.up.railway.app/swagger-ui/index.html",
    demoNote: "A primeira abertura pode levar alguns segundos.",
    image: salesApi,
    imageAlt: "Documentação Swagger da Sales API com as rotas de produtos e vendedores",
  },
  {
    slug: "auditor-de-documentos",
    proof: "Cada alerta segue uma de 13 regras explicáveis; a IA só completa campos que faltam.",
    name: "Auditor de Documentos",
    category: "Full stack com IA aplicada",
    description: "Lê documentos e aponta inconsistências para uma pessoa revisar, mostrando de onde veio cada informação.",
    highlights: [
      "Parser determinístico como fonte principal; a IA só preenche campos ausentes, com validação Zod.",
      "13 regras explicáveis, cada achado com severidade, confiança e evidência.",
      "Avaliação reproduzível contra um gabarito sintético, com testes unitários e E2E no CI.",
    ],
    stack: ["Next.js", "TypeScript", "Zod", "Playwright"],
    repository: "https://github.com/lucasppinheiro/auditor-documentos-ia",
    demo: "https://auditor-documentos-ia.vercel.app",
    image: auditor,
    imageAlt: "Painel do Auditor de Documentos com a revisão atual e os números da avaliação",
  },
  {
    slug: "futebol-dashboard",
    proof: "Antes de publicar, os dados passam por testes e são conferidos com o ge.",
    name: "Futebol Dashboard",
    category: "Dados e automação com Python",
    description: "Jogos, tabela e artilharia do Brasileirão, com os dados da CBF atualizados sozinhos durante o campeonato.",
    highlights: [
      "Dados oficiais da CBF, conferidos com o ge para saber se a classificação está atualizada.",
      "O GitHub Actions atualiza os dados nos horários de jogo, roda os testes e só publica quando a validação passa.",
      "Build estático com páginas por clube e endpoints JSON, publicado na Vercel.",
    ],
    stack: ["Python", "Flask", "Chart.js", "GitHub Actions"],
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
    category: "Full stack com .NET",
    description: "Busca de filmes e séries com filtros, trailer e recomendações, usando a base do TMDB.",
    highlights: ["CI com testes, lint, build e Docker Compose."],
    stack: ["React", "TypeScript", ".NET 10", "Docker"],
    repository: "https://github.com/lucasppinheiro/cinesearch",
    demo: "https://cinesearch-jet.vercel.app",
    demoNote: "A API usa hospedagem gratuita: a primeira busca pode levar até 1 minuto.",
    image: cinesearch,
    imageAlt: "Página inicial do CineSearch com busca, filtros e filmes em alta",
  },
  {
    slug: "caderno-de-receitas",
    name: "Caderno de Receitas",
    category: "Front-end e PWA",
    description: "Receitas brasileiras com busca e filtros, que funciona até sem internet.",
    highlights: ["Testes de navegação por teclado e acessibilidade com Playwright e axe, no computador e no celular."],
    stack: ["React", "TypeScript", "PWA", "Vitest"],
    repository: "https://github.com/lucasppinheiro/caderno-de-receitas",
    demo: "https://lucasppinheiro.github.io/caderno-de-receitas/",
    image: caderno,
    imageAlt: "Página inicial do Caderno de Receitas",
  },
];
