import Image from "next/image";

const features = [
  {
    label: "Depuis 2012",
    description: "Plus de dix ans d'histoire au cœur de Montréal.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M12 8v4l3 2m6-2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
      />
    ),
  },
  {
    label: "Café local",
    description: "Un commerce indépendant, ancré dans son quartier.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M3 10.5 12 4l9 6.5M5 9.5V20h14V9.5M9 20v-6h6v6"
      />
    ),
  },
  {
    label: "Produits de qualité",
    description: "Grains sélectionnés et torréfiés avec soin.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M4 21h12M6 3h8l-1 9a3 3 0 0 1-3 3h0a3 3 0 0 1-3-3L6 3Zm8 4h2a2 2 0 0 1 2 2v0a2 2 0 0 1-2 2h-2.3"
      />
    ),
  },
  {
    label: "Ambiance chaleureuse",
    description: "Un lieu pensé pour se poser et se retrouver.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M12 21c-4-3-8-6.5-8-10.5A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 8 4.5c0 4-4 7.5-8 10.5Z"
      />
    ),
  },
];

export default function About() {
  return (
    <section id="apropos" className="bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <p className="text-sm tracking-[0.3em] uppercase text-gold">
              À propos
            </p>
            <h2 className="mt-4 font-serif text-3xl text-espresso sm:text-4xl">
              Un café indépendant au cœur de Montréal
            </h2>
            <p className="mt-6 leading-relaxed text-coffee-light">
              Depuis 2012, Café Différance accueille les travailleurs du
              quartier, les visiteurs et les passionnés de café dans une
              ambiance simple et chaleureuse. L&apos;équipe prépare des cafés
              de spécialité, des lattés, des cappuccinos et des pâtisseries
              avec attention.
            </p>
            <p className="mt-4 leading-relaxed text-coffee-light">
              Situé près de la Place Victoria, le café est reconnu pour la
              qualité constante de ses produits, son service attentionné et
              son atmosphère conviviale.
            </p>

            <dl className="mt-10 grid grid-cols-2 gap-6">
              {features.map((feature) => (
                <div key={feature.label} className="flex items-start gap-3">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    className="mt-0.5 h-6 w-6 shrink-0 text-gold"
                  >
                    {feature.icon}
                  </svg>
                  <div>
                    <dt className="font-serif text-base text-espresso">
                      {feature.label}
                    </dt>
                    <dd className="mt-1 text-sm text-coffee-light">
                      {feature.description}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>

          <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-beige shadow-xl">
            <Image
              src="/images/about/interieur.webp"
              alt="Intérieur chaleureux du Café Différance à Montréal"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
