import Image from "next/image";

const links = [
  { href: "#accueil", label: "Accueil" },
  { href: "#apropos", label: "À propos" },
  { href: "#menu", label: "Menu" },
  { href: "#galerie", label: "Galerie" },
  { href: "#avis", label: "Avis" },
  { href: "#visite", label: "Nous trouver" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-espresso text-cream/80">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-10 sm:grid-cols-3">
          <div>
            <p className="flex items-center gap-3 font-serif text-xl text-cream">
              <Image
                src="/images/logo/logo.png.jpg"
                alt="Logo Café Différance"
                width={31}
                height={30}
                className="h-[30px] w-auto"
              />
              Café Différance
            </p>
            <p className="mt-3 text-sm leading-relaxed">
              449 avenue Viger Ouest
              <br />
              Montréal, QC H2Z 2B8
              <br />
              <a href="tel:+15144195415" className="hover:text-gold transition-colors">
                (514) 419-5415
              </a>
            </p>
          </div>

          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-gold">
              Liens rapides
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              {links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-gold transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-gold">
              Suivez-nous
            </p>
            <a
              href="https://www.instagram.com/cafedifferance/?hl=fr"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block text-sm hover:text-gold transition-colors"
            >
              Instagram
            </a>
          </div>
        </div>

        <div className="mt-12 border-t border-cream/15 pt-6 text-xs text-cream/50">
          © {year} Café Différance. Tous droits réservés.
        </div>
      </div>
    </footer>
  );
}
