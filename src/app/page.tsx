import Image from "next/image";
import { ArrowDown, ArrowUpRight, Check, Code2, ExternalLink, Mail } from "lucide-react";
import { Header } from "@/components/header";
import { featuredProjects, otherProjects, type Project } from "@/data/projects";

const mono = "font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.1em]";
const stack = ["React", "TypeScript", "Next.js", "Node.js", "Java", "Spring Boot", ".NET", "Python", "PostgreSQL", "MongoDB"];
const about = [
  { label: "Onde", text: "Paraná, Brasil" },
  { label: "Foco", text: "Aplicações web completas, com testes automatizados, acessibilidade e publicação pelo CI." },
  { label: "Procuro", text: "Vaga de desenvolvedor full stack." },
];

function ProjectLinks({ project }: { project: Project }) {
  const link = "inline-flex min-h-11 items-center gap-1 hover:text-[#34506f]";
  return <div className="flex flex-wrap gap-x-6 text-sm font-bold text-[#47688f]">
    {project.demo && <a className={link} href={project.demo} target="_blank" rel="noreferrer">Demonstração <ArrowUpRight size={16} /></a>}
    <a className={link} href={project.repository} target="_blank" rel="noreferrer">Código <Code2 size={16} /></a>
  </div>;
}

function Stack({ items }: { items: string[] }) {
  return <ul className="flex flex-wrap gap-2" aria-label="Tecnologias">
    {items.map((item) => <li className="rounded bg-white px-2.5 py-1 font-[family-name:var(--font-mono)] text-[11px] text-zinc-600 ring-1 ring-zinc-200" key={item}>{item}</li>)}
  </ul>;
}

function FeaturedCard({ project }: { project: Project }) {
  return <article className="flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50 transition hover:border-[#b8cbe5] hover:bg-white hover:shadow-lg hover:shadow-zinc-200/50">
    <Image className="aspect-[16/10] h-auto w-full border-b border-zinc-200 object-cover object-top" src={project.image} alt={project.imageAlt} sizes="(min-width: 1152px) 552px, (min-width: 768px) 50vw, 100vw" />
    <div className="flex flex-1 flex-col p-6">
      <p className={`${mono} text-zinc-500`}>{project.category}</p>
      <h3 className="mt-3 text-xl font-bold tracking-[-.04em] text-zinc-950">{project.name}</h3>
      <p className="mt-3 text-sm leading-6 text-zinc-600">{project.description}</p>
      <ul className="mt-5 space-y-2 text-sm leading-6 text-zinc-700">
        {project.highlights.map((item) => <li className="flex gap-2" key={item}><Check className="mt-1 shrink-0 text-[#47688f]" size={16} aria-hidden="true" />{item}</li>)}
      </ul>
      <div className="mt-6"><Stack items={project.stack} /></div>
      <div className="mt-auto pt-5">
        <ProjectLinks project={project} />
        {project.demoNote && <p className="text-xs leading-5 text-zinc-500">{project.demoNote}</p>}
      </div>
    </div>
  </article>;
}

function OtherCard({ project }: { project: Project }) {
  return <article className="flex flex-col gap-5 rounded-xl border border-zinc-200 bg-zinc-50 p-5 sm:flex-row">
    <Image className="aspect-[16/10] h-auto w-full rounded-md border border-zinc-200 object-cover object-top sm:w-44 sm:self-start" src={project.image} alt={project.imageAlt} sizes="(min-width: 640px) 176px, 100vw" />
    <div className="flex flex-1 flex-col">
      <p className={`${mono} text-zinc-500`}>{project.category}</p>
      <h4 className="mt-2 text-lg font-bold tracking-[-.03em] text-zinc-950">{project.name}</h4>
      <p className="mt-2 text-sm leading-6 text-zinc-600">{project.description} {project.highlights.join(" ")}</p>
      <div className="mt-4"><Stack items={project.stack} /></div>
      <div className="mt-2"><ProjectLinks project={project} /></div>
      {project.demoNote && <p className="text-xs leading-5 text-zinc-500">{project.demoNote}</p>}
    </div>
  </article>;
}

export default function Home() {
  return <>
    <Header />
    <main id="inicio">
      <section className="bg-[#f7f7f7] py-20 sm:py-24">
        <div className="mx-auto grid w-full max-w-6xl gap-14 px-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(280px,.6fr)] lg:items-end">
          <div>
            <p className={`${mono} mb-5 flex items-center gap-2 text-zinc-600`}><span className="h-2 w-2 rounded-full bg-[#7396c8]" />Disponível para oportunidades</p>
            <h1 className="max-w-4xl text-balance text-[clamp(2.6rem,4.5vw,4.65rem)] font-bold leading-[1.02] tracking-[-.06em] text-zinc-950">Desenvolvedor Full Stack</h1>
            <p className="mt-5 max-w-2xl text-pretty text-xl font-semibold leading-8 tracking-[-.02em] text-zinc-800 sm:text-2xl">React e TypeScript no front-end. APIs em Node.js, Java e .NET.</p>
            <p className="mt-5 max-w-2xl text-pretty text-base leading-7 text-zinc-600 sm:text-lg">Sou Lucas Pinheiro. Construo aplicações web de ponta a ponta: interface, API, banco de dados, testes automatizados e publicação.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a className="inline-flex items-center gap-2 rounded-md bg-[#47688f] px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#34506f]" href="#projetos">Ver projetos <ArrowDown size={17} /></a>
              <a className="inline-flex items-center gap-2 rounded-md border border-zinc-300 px-5 py-3 text-sm font-bold text-zinc-900 transition hover:border-[#b8cbe5] hover:bg-white" href="https://github.com/lucasppinheiro" target="_blank" rel="noreferrer"><Code2 size={17} />GitHub</a>
              <a className="inline-flex items-center gap-2 rounded-md border border-zinc-300 px-5 py-3 text-sm font-bold text-zinc-900 transition hover:border-[#b8cbe5] hover:bg-white" href="https://www.linkedin.com/in/lucaspinheirodev" target="_blank" rel="noreferrer"><ExternalLink size={17} />LinkedIn</a>
            </div>
            <p className="mt-10 max-w-3xl border-t border-zinc-200 pt-4 font-[family-name:var(--font-mono)] text-xs leading-6 text-zinc-500">{stack.join(" · ")}</p>
          </div>
          <aside id="sobre" className="border-l-2 border-[#7396c8] pl-6 lg:mb-1" aria-labelledby="sobre-titulo">
            <h2 id="sobre-titulo" className={`${mono} mb-6 text-zinc-500`}>Sobre mim</h2>
            <dl className="space-y-5">
              {about.map((item) => <div key={item.label}><dt className="text-base font-bold tracking-[-.02em] text-zinc-950">{item.label}</dt><dd className="mt-1 text-sm leading-6 text-zinc-600">{item.text}</dd></div>)}
            </dl>
          </aside>
        </div>
      </section>
      <section id="projetos" className="bg-white py-20 sm:py-24">
        <div className="mx-auto w-full max-w-6xl px-6">
          <div className="mb-11 flex max-w-3xl flex-col gap-5">
            <p className={`${mono} flex items-center gap-2 text-zinc-600`}><span className="h-2 w-2 rounded-full bg-[#7396c8]" />Projetos selecionados</p>
            <h2 className="text-balance text-4xl font-bold tracking-[-.055em] text-zinc-950 sm:text-5xl">O que eu construí</h2>
            <p className="max-w-xl text-zinc-600">Quatro projetos completos, cada um com demonstração online, código aberto e testes que rodam no CI.</p>
          </div>
          <div className="grid gap-5 md:grid-cols-2">{featuredProjects.map((project) => <FeaturedCard project={project} key={project.name} />)}</div>
          <h3 className="mt-14 text-2xl font-bold tracking-[-.04em] text-zinc-950">Outros projetos</h3>
          <div className="mt-5 grid gap-5 lg:grid-cols-2">{otherProjects.map((project) => <OtherCard project={project} key={project.name} />)}</div>
        </div>
      </section>
    </main>
    <footer id="contato" className="bg-zinc-800 py-14 text-white sm:py-16"><div className="mx-auto grid w-full max-w-6xl gap-12 px-6 md:grid-cols-[1.25fr_.75fr] md:items-end"><div><p className={`${mono} flex items-center gap-2 text-zinc-300`}><span className="h-2 w-2 rounded-full bg-[#a8c0e0]" />Contato</p><h2 className="mt-4 text-balance text-4xl font-bold tracking-[-.055em] sm:text-5xl">Vamos falar sobre uma oportunidade?</h2><p className="mt-4 max-w-xl leading-7 text-zinc-300">Estou disponível para oportunidades em desenvolvimento de software e projetos em que eu possa contribuir de ponta a ponta.</p></div><div className="space-y-7 md:justify-self-end"><div><p className={`${mono} mb-3 text-zinc-400`}>E-mail</p><a className="inline-flex whitespace-nowrap items-center gap-2 border-b border-[#a8c0e0] pb-2 text-sm font-semibold text-white transition hover:text-[#d4e1f2]" href="mailto:lucas.gabrielpnr@gmail.com"><Mail className="shrink-0 text-[#b8cbe5]" size={17} />lucas.gabrielpnr@gmail.com</a></div><div><p className={`${mono} mb-3 text-zinc-400`}>Perfis</p><div className="flex gap-5 text-sm font-semibold"><a className="inline-flex min-h-11 items-center gap-1 text-zinc-200 transition hover:text-[#b8cbe5]" href="https://www.linkedin.com/in/lucaspinheirodev" target="_blank" rel="noreferrer">LinkedIn <ExternalLink size={14} /></a><a className="inline-flex min-h-11 items-center gap-1 text-zinc-200 transition hover:text-[#b8cbe5]" href="https://github.com/lucasppinheiro" target="_blank" rel="noreferrer">GitHub <ExternalLink size={14} /></a></div></div></div></div><div className="mx-auto mt-12 w-full max-w-6xl border-t border-zinc-600 px-6 pt-5 text-xs text-zinc-400">© 2026 Lucas Pinheiro</div></footer>
  </>;
}
