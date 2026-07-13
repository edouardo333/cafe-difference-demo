"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const links = [
  { href: "#accueil", label: "Accueil" },
  { href: "#apropos", label: "À propos" },
  { href: "#menu", label: "Menu" },
  { href: "#galerie", label: "Galerie" },
  { href: "#avis", label: "Avis" },
  { href: "#visite", label: "Nous trouver" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        solid
          ? "bg-cream/95 backdrop-blur shadow-sm"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto max-w-6xl px-6 h-20 flex items-center justify-between">
        <a
          href="#accueil"
          className={`flex items-center gap-3 font-serif text-xl tracking-wide transition-colors ${
            solid ? "text-espresso" : "text-cream"
          }`}
        >
          <Image
            src="/images/logo/logo.png.jpg"
            alt="Logo Café Différance"
            width={31}
            height={30}
            className="h-[30px] w-auto"
          />
          Café Différance
        </a>

        <ul
          className={`hidden md:flex items-center gap-8 text-sm tracking-wide transition-colors ${
            solid ? "text-espresso/90" : "text-cream/90"
          }`}
        >
          {links.slice(0, -1).map((link) => (
            <li key={link.href}>
              <a href={link.href} className="hover:text-gold transition-colors">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#visite"
          className="hidden md:inline-flex items-center rounded-full bg-gold px-5 py-2.5 text-sm font-medium text-cream transition-colors hover:bg-coffee-light"
        >
          Nous visiter
        </a>

        <button
          type="button"
          aria-label="Ouvrir le menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className={`md:hidden flex flex-col gap-1.5 p-2 ${
            solid ? "text-espresso" : "text-cream"
          }`}
        >
          <span
            className={`block h-0.5 w-6 bg-current transition-transform ${
              open ? "translate-y-2 rotate-45" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-current transition-opacity ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-current transition-transform ${
              open ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-cream border-t border-beige px-6 py-6">
          <ul className="flex flex-col gap-4 text-espresso text-base">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-1 hover:text-gold transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
