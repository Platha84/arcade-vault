"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useState } from "react";

// Con cacheComponents, usePathname suspende en rutas con params desconocidos.
export default function Nav() {
  return (
    <Suspense fallback={<NavView pathname="" />}>
      <ActiveNav />
    </Suspense>
  );
}

function ActiveNav() {
  return <NavView pathname={usePathname()} />;
}

function NavView({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);

  // Cierra el menú en cualquier cambio de ruta (incluido atrás/adelante).
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setOpen(false);
  }

  const close = () => setOpen(false);
  const library = pathname === "/" || pathname.startsWith("/games/") ? "active" : "";
  const hall = pathname === "/hall-of-fame" ? "active" : "";
  const login = pathname === "/login" ? "active" : "";

  return (
    <>
      <nav className="av-nav">
        <Link href="/" className="logo" onClick={close}>
          <div className="logo-mark" />
          <div className="logo-text neon-cyan">
            ARCADE <span className="neon-magenta">VAULT</span>
          </div>
        </Link>
        <div className="links">
          <Link href="/" className={library}>
            Biblioteca
          </Link>
          <Link href="/hall-of-fame" className={hall}>
            Salón de la Fama
          </Link>
        </div>
        <div className="spacer" />
        <div className="coin-counter">
          <span className="coin" />
          <span>CRÉDITOS · 03</span>
        </div>
        <Link href="/login" className="btn auth-btn">
          Iniciar Sesión
        </Link>
        <button
          type="button"
          className="btn ghost hamburger"
          onClick={() => setOpen(true)}
          aria-label="Menú"
          aria-expanded={open}
        >
          ≡
        </button>
      </nav>

      <div className={`av-mobile-backdrop${open ? " open" : ""}`} onClick={close} />
      <aside className={`av-mobile-panel${open ? " open" : ""}`} inert={!open}>
        <div className="pixel neon-cyan mb-4 text-[11px]">MENÚ</div>
        <Link href="/" className={library} onClick={close}>
          Biblioteca
        </Link>
        <Link href="/hall-of-fame" className={hall} onClick={close}>
          Salón de la Fama
        </Link>
        <Link href="/login" className={login} onClick={close}>
          Iniciar Sesión
        </Link>
        <div className="flex-1" />
        <div className="pixel text-[9px] tracking-[0.16em] text-(--ink-faint)">CRÉDITOS · 03</div>
      </aside>
    </>
  );
}
