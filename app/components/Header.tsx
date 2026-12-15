"use client";

import Link from "next/link";
import { useState } from "react";

const navigation = [
  { label: "Inicio", href: "/" },
  { label: "Programación", href: "/programacion" },
  { label: "Archivo", href: "/archivo" },
  { label: "La radio", href: "/la-radio" },
];

type HeaderProps = {
  onListen: () => void;
  activePath?: string;
};

function StaticRitualMark() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 64 64"
      className="size-10 shrink-0 text-accent sm:size-12"
    >
      <g fill="none" stroke="currentColor" strokeWidth="4">
        <circle
          cx="32"
          cy="32"
          r="25"
          strokeDasharray="31 8.27"
          transform="rotate(-81 32 32)"
        />

        <circle
          cx="32"
          cy="32"
          r="15"
          strokeDasharray="19 4.56"
          transform="rotate(-81 32 32)"
        />
      </g>

      <path d="M28 0h8v64h-8z" fill="var(--background)" />

      <path d="M30 0h4v64h-4z" fill="currentColor" />
    </svg>
  );
}

export default function Header({ onListen, activePath = "/" }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function handleListen() {
    setIsMenuOpen(false);
    onListen();
  }

  function closeMenu() {
    setIsMenuOpen(false);
  }

  return (
    <header
      className="relative z-20 border-b border-border"
      style={{
        backgroundColor: "#090909",
        backgroundBlendMode: "normal, luminosity",
        backgroundImage:
          "linear-gradient(#0006, #0006), url('/images/metal-texture-rust.png')",
        backgroundSize: "auto, 640px 640px",
      }}
    >
      {" "}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-foreground/10"
      />
      <div className="mx-auto flex min-h-20 max-w-7xl items-center justify-between gap-4 px-5 lg:min-h-24 lg:px-8">
        <Link
          href="/"
          onClick={closeMenu}
          className="flex min-w-0 items-center gap-2.5 sm:gap-3"
          aria-label="Static Ritual — Inicio"
        >
          <StaticRitualMark />

          <span className="whitespace-nowrap font-display text-2xl font-bold uppercase leading-none tracking-tight sm:text-3xl">
            Static Ritual
          </span>
        </Link>

        <nav aria-label="Navegación principal" className="hidden lg:block">
          <ul className="flex items-center gap-8 font-mono text-xs">
            {navigation.map(({ label, href }) => {
              const isActive = activePath === href;

              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={isActive ? "page" : undefined}
                    className={`inline-flex min-h-11 items-center border-b-2 py-2 transition-colors hover:text-accent ${
                      isActive
                        ? "border-accent text-foreground"
                        : "border-transparent text-muted"
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          type="button"
          onClick={handleListen}
          className="hidden min-h-12 shrink-0 border border-accent px-5 font-mono text-xs uppercase tracking-wider text-accent transition-colors hover:bg-accent hover:text-white lg:block"
        >
          Escuchar demo
        </button>

        <button
          type="button"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setIsMenuOpen((open) => !open)}
          className="flex size-11 shrink-0 items-center justify-center border border-border text-2xl transition-colors hover:border-accent hover:text-accent lg:hidden"
        >
          <span aria-hidden="true">{isMenuOpen ? "×" : "☰"}</span>
        </button>
      </div>
      <nav
        id="mobile-navigation"
        aria-label="Navegación móvil"
        hidden={!isMenuOpen}
        className="border-t border-border px-5 py-5 lg:hidden"
      >
        <ul className="flex flex-col gap-2 font-mono text-sm">
          {navigation.map(({ label, href }) => {
            const isActive = activePath === href;

            return (
              <li key={href}>
                <Link
                  href={href}
                  onClick={closeMenu}
                  aria-current={isActive ? "page" : undefined}
                  className={`flex min-h-11 items-center transition-colors hover:text-accent ${
                    isActive ? "text-accent" : "text-foreground"
                  }`}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>

        <button
          type="button"
          onClick={handleListen}
          className="industrial-button mt-4 min-h-12 w-full px-5 font-mono text-xs uppercase tracking-wider"
        >
          Escuchar Set
        </button>
      </nav>
    </header>
  );
}
