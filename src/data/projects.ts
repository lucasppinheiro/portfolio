import type { StaticImageData } from "next/image";
import acessamapa from "@/assets/projects/acessamapa.webp";
import auditor from "@/assets/projects/auditor.webp";
import caderno from "@/assets/projects/caderno.webp";
import cinesearch from "@/assets/projects/cinesearch.webp";
import futebol from "@/assets/projects/futebol.webp";
import salesApi from "@/assets/projects/sales-api.webp";

export type Project = {
  name: string;
  category: string;
  description: string;
  highlights: string[];
  stack: string[];
  repository: string;
  demo?: string;
  demoNote?: string;
  image: StaticImageData;
  imageAlt: string;
};

export const featuredProjects: Project[] = [
  {
    name: "AcessaMapa",
    category: "Full stack · Node.js",
    description: "Plataforma colaborativa para consultar e contribuir com informações de acessibilidade urbana, com lista, mapa, avaliações e moderação.",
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
    name: "Sales API",
    category: "Back-end · Java",
    description: "API REST para registrar vendas com itens e produtos, com total calculado pela API, histórico de correções e relatórios por vendedor e por produto.",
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
    name: "Auditor de Documentos",
    category: "Full stack · IA aplicada",
    description: "Apoio à revisão documental que organiza indícios para análise humana, com regras explicáveis, origem de cada campo e trilha de auditoria.",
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
    name: "Futebol Dashboard",
    category: "Dados e automação · Python",
    description: "Dashboard do Brasileirão com classificação, rodadas, artilharia, gráficos, comparador e uma página para cada clube.",
    highlights: [
      "Dados oficiais da CBF, conferidos com o ge para saber se a classificação está atualizada.",
      "O GitHub Actions atualiza os dados de hora em hora, roda os testes e só publica quando a validação passa.",
      "Build estático com páginas por clube e endpoints JSON, publicado na Vercel.",
    ],
    stack: ["Python", "Flask", "Chart.js", "GitHub Actions"],
    repository: "https://github.com/lucasppinheiro/futebol-dashboard",
    demo: "https://futebol-dashboard.vercel.app/",
    image: futebol,
    imageAlt: "Tabela de classificação do Brasileirão no Futebol Dashboard",
  },
];

export const otherProjects: Project[] = [
  {
    name: "CineSearch",
    category: "Full stack · .NET",
    description: "Busca de filmes e séries com filtros, trailers e recomendações, usando uma API própria em .NET entre o front-end React e o TMDB.",
    highlights: ["CI com testes, lint, build e Docker Compose."],
    stack: ["React", "TypeScript", ".NET 10", "Docker"],
    repository: "https://github.com/lucasppinheiro/cinesearch",
    demo: "https://cinesearch-jet.vercel.app",
    demoNote: "A API usa hospedagem gratuita: a primeira busca pode levar até 1 minuto.",
    image: cinesearch,
    imageAlt: "Página inicial do CineSearch com busca, filtros e filmes em alta",
  },
  {
    name: "Caderno de Receitas",
    category: "Front-end · PWA",
    description: "Catálogo de receitas brasileiras com busca, filtros e funcionamento offline.",
    highlights: ["Testes de navegação por teclado e acessibilidade com Playwright e axe, no computador e no celular."],
    stack: ["React", "TypeScript", "PWA", "Vitest"],
    repository: "https://github.com/lucasppinheiro/caderno-de-receitas",
    demo: "https://lucasppinheiro.github.io/caderno-de-receitas/",
    image: caderno,
    imageAlt: "Página inicial do Caderno de Receitas",
  },
];
