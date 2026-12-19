import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Header } from "@/components/header";
import { featuredProjects, otherProjects, type Project } from "@/data/projects";

const skills = [
  { area: "Front-end", items: "React, TypeScript e Next.js" },
  { area: "Back-end", items: "Node.js, Java com Spring Boot, .NET e Python" },
  { area: "Bancos de dados", items: "PostgreSQL e MongoDB" },
  { area: "Testes e entrega", items: "Vitest, JUnit, Playwright, Docker e GitHub Actions" },
];

const container = "mx-auto w-full max-w-5xl px-6";
const textLink = "inline-flex min-h-11 items-center gap-1 font-semibold text-brand underline-offset-4 hover:underline";

function NewTab() {
  return <span className="sr-only"> (abre em nova aba)</span>;
}

function ProjectLinks({ project }: { project: Project }) {
  return <div className="flex gap-5 text-sm">
    {project.demo && <a className={textLink} href={project.demo} target="_blank" rel="noreferrer">Demonstração <ArrowUpRight size={15} aria-hidden="true" /><NewTab /></a>}
    <a className={textLink} href={project.repository} target="_blank" rel="noreferrer">Código <ArrowUpRight size={15} aria-hidden="true" /><NewTab /></a>
  </div>;
}

function ProjectCard({ project }: { project: Project }) {
  return <article id={project.slug}>
    <a href={project.demo ?? project.repository} target="_blank" rel="noreferrer" className="block overflow-hidden rounded-lg ring-1 ring-line transition-shadow hover:shadow-md">
      <Image className="h-auto w-full" src={project.image} alt={project.imageAlt} sizes="(min-width: 1024px) 464px, (min-width: 768px) 45vw, 100vw" />
      <span className="sr-only">Abrir {project.name}</span><NewTab />
    </a>
    <h3 className="mt-5 text-lg font-bold text-ink">{project.name}</h3>
    <p className="mt-1 text-[15px] leading-6 text-muted">{project.description}</p>
    {project.proof && <p className="mt-2 text-[15px] leading-6 text-ink">{project.proof}</p>}
    <p className="mt-2 text-sm text-muted">{project.stack.join(", ")}</p>
    <ProjectLinks project={project} />
  </article>;
}

export default function Home() {
  return <>
    <a href="#conteudo" className="sr-only z-30 rounded-md bg-ink font-bold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:px-4 focus:py-3">Pular para o conteúdo</a>
    <Header />
    <main id="conteudo">
      <section id="inicio" className="py-16 sm:py-20">
        <div className={container}>
          <p className="inline-flex items-center gap-2 text-sm font-semibold text-muted">
            <span className="size-2 rounded-full bg-available" aria-hidden="true" />
            Disponível para estágio e vaga júnior
          </p>
          <h1 className="mt-4 text-[clamp(2.25rem,5vw,3.5rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-ink">Oi, eu sou o Lucas.</h1>
          <p className="mt-5 max-w-[56ch] leading-7 text-muted sm:text-lg sm:leading-8">Sou desenvolvedor full stack com React, Node.js e Java, de Cornélio Procópio (PR). Estudo Análise e Desenvolvimento de Sistemas na Universidade Tecnológica Federal do Paraná, com formatura prevista para o segundo semestre de 2027.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a className="inline-flex min-h-11 items-center rounded-lg bg-brand px-5 text-sm font-bold text-white transition-colors hover:bg-brand-deep" href="#projetos">Ver projetos</a>
            <a className="inline-flex min-h-11 items-center rounded-lg px-5 text-sm font-bold text-ink ring-1 ring-line transition-colors hover:ring-brand" href="https://github.com/lucasppinheiro" target="_blank" rel="noreferrer">GitHub<NewTab /></a>
            <a className="inline-flex min-h-11 items-center rounded-lg px-5 text-sm font-bold text-ink ring-1 ring-line transition-colors hover:ring-brand" href="https://www.linkedin.com/in/lucaspinheirodev" target="_blank" rel="noreferrer">LinkedIn<NewTab /></a>
          </div>
        </div>
      </section>

      <section id="projetos" className="pb-16 sm:pb-20">
        <div className={container}>
          <h2 className="text-2xl font-extrabold tracking-[-0.02em] text-ink">Projetos</h2>
          <div className="mt-8 grid gap-x-10 gap-y-12 md:grid-cols-2">{featuredProjects.map((project) => <ProjectCard project={project} key={project.slug} />)}</div>

          <h3 className="mt-14 text-lg font-bold text-ink">Outros projetos</h3>
          <ul className="mt-3 divide-y divide-line border-y border-line">
            {otherProjects.map((project) => <li id={project.slug} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6" key={project.slug}>
              <p className="text-[15px] leading-6 text-muted"><span className="font-bold text-ink">{project.name}</span>: {project.description}</p>
              <div className="shrink-0"><ProjectLinks project={project} /></div>
            </li>)}
          </ul>
          <p className="mt-8 text-sm text-muted">As demos do AcessaMapa e do CineSearch ficam num servidor gratuito que dorme quando ninguém usa, então podem demorar até 1 minuto para abrir.</p>
        </div>
      </section>

      <section id="tecnologias" className="border-t border-line py-16 sm:py-20">
        <div className={container}>
          <h2 className="text-2xl font-extrabold tracking-[-0.02em] text-ink">Tecnologias</h2>
          <dl className="mt-6 grid gap-x-10 gap-y-5 sm:grid-cols-2">
            {skills.map((skill) => <div key={skill.area}>
              <dt className="text-sm font-bold text-ink">{skill.area}</dt>
              <dd className="text-sm leading-6 text-muted">{skill.items}</dd>
            </div>)}
          </dl>
        </div>
      </section>
    </main>

    <footer id="contato" className="on-dark bg-brand-deep py-14 text-white">
      <div className={container}>
        <h2 className="text-2xl font-extrabold tracking-[-0.02em]">Vamos conversar?</h2>
        <p className="mt-2 max-w-[60ch] leading-7 text-[#cbd5e1]">Gostou de algum projeto ou quer saber como eu trabalho? Me escreve, vou gostar de conversar.</p>
        <a className="mt-5 inline-flex min-h-11 items-center text-[clamp(1.05rem,4.6vw,1.375rem)] font-bold underline decoration-accent decoration-2 underline-offset-[6px] transition-colors [overflow-wrap:anywhere] hover:text-accent" href="mailto:lucas.gabrielpnr@gmail.com">lucas.gabrielpnr@gmail.com</a>
      </div>
    </footer>
  </>;
}
