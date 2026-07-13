const reviews = [
  {
    name: "Jeremy Fokkens",
    text: "Le macchiato était parfaitement équilibré et les biscuits au chocolat fraîchement préparés étaient excellents. Le personnel est chaleureux, compétent et attentionné.",
  },
  {
    name: "Jeremie Bernard",
    text: "Un petit café bien caché près de la Place Victoria. Le service est efficace et chaleureux, et les lattés, cappuccinos et pâtisseries sont préparés avec beaucoup de soin.",
  },
  {
    name: "Youssef Sawan",
    text: "Le café de spécialité, les cafés filtre et les boissons saisonnières sont excellents. Le service est rapide et sympathique, et les pâtisseries sont très bonnes.",
  },
];

const googleReviewsUrl =
  "https://www.google.com/maps/place/Caf%C3%A9+Diff%C3%A9rance/@45.5027028,-73.5649807,16z/data=!3m1!4b1!4m6!3m5!1s0x4cc91a5b01eba59d:0x414a7a8b3c5be20b!8m2!3d45.5026997!4d-73.5628155!16s%2Fg%2F1hc40vd40?entry=ttu";

function Stars({ count = 5 }: { count?: number }) {
  return (
    <div className="flex gap-0.5 text-gold">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
          <path d="M10 1.5l2.6 5.27 5.82.85-4.21 4.1.99 5.79L10 14.9l-5.2 2.73.99-5.79-4.21-4.1 5.82-.85L10 1.5z" />
        </svg>
      ))}
    </div>
  );
}

export default function Reviews() {
  return (
    <section id="avis" className="bg-cream-dark py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-xl text-center">
          <p className="text-sm tracking-[0.3em] uppercase text-gold">Avis</p>
          <h2 className="mt-4 font-serif text-3xl text-espresso sm:text-4xl">
            Ce que nos clients en pensent
          </h2>
          <div className="mt-5 flex items-center justify-center gap-3">
            <Stars />
            <span className="font-serif text-lg text-espresso">4,7</span>
            <span className="text-sm text-coffee-light">
              · 440 avis Google
            </span>
          </div>
          <a
            href={googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block text-sm font-medium text-gold underline-offset-4 hover:underline"
          >
            Voir les avis Google
          </a>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review) => (
            <div
              key={review.name}
              className="flex flex-col rounded-2xl border border-beige bg-cream p-6 shadow-sm"
            >
              <Stars />
              <p className="mt-4 flex-1 text-sm leading-relaxed text-coffee-light">
                {review.text}
              </p>
              <p className="mt-5 font-serif text-espresso">{review.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
