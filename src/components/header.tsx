"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";

const links = [{ href: "#projetos", label: "Projetos" }, { href: "#experiencia", label: "Experiência" }, { href: "#tecnologias", label: "Tecnologias" }, { href: "#contato", label: "Contato" }];

export function Header() {
  const [open, setOpen] = useState(false);
  return <header className="sticky top-0 z-20 bg-white/90 backdrop-blur-md">
    <nav className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between px-6" aria-label="Navegação principal">
      <a href="#inicio" className="font-bold text-ink">Lucas Pinheiro</a>
      <div className="hidden items-center gap-1 md:flex">{links.map((link) => <a className="rounded-md px-3 py-2 text-sm font-semibold text-muted transition-colors hover:bg-line/60 hover:text-ink" href={link.href} key={link.href}>{link.label}</a>)}</div>
      <button className="grid size-11 place-items-center rounded-md text-ink md:hidden" type="button" aria-expanded={open} aria-controls="menu-celular" aria-label={open ? "Fechar menu" : "Abrir menu"} onClick={() => setOpen((value) => !value)}>{open ? <X size={24} /> : <Menu size={24} />}</button>
    </nav>
    {open && <div id="menu-celular" className="border-t border-line bg-paper px-6 pb-4 pt-2 md:hidden">{links.map((link) => <a className="block py-3 text-lg font-semibold text-ink" href={link.href} key={link.href} onClick={() => setOpen(false)}>{link.label}</a>)}</div>}
  </header>;
}
