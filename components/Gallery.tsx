import Image from "next/image";

const images = [
  { label: "L'espace café", src: "/images/gallery/espace-cafe.webp" },
  { label: "Nos espressos", src: "/images/gallery/nos-espressos.webp" },
  { label: "Le comptoir", src: "/images/gallery/le-comptoir.webp" },
  { label: "Nos pâtisseries", src: "/images/gallery/nos-patisseries.webp" },
  { label: "Ambiance du soir", src: "/images/gallery/ambiance-du-soir.webp" },
  { label: "Devanture du café", src: "/images/gallery/devanture-du-cafe.webp" },
];

export default function Gallery() {
  return (
    <section id="galerie" className="bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-xl text-center">
          <p className="text-sm tracking-[0.3em] uppercase text-gold">
            Galerie
          </p>
          <h2 className="mt-4 font-serif text-3xl text-espresso sm:text-4xl">
            Un aperçu du café
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
          {images.map((image) => (
            <div
              key={image.label}
              className="group relative aspect-square overflow-hidden rounded-2xl"
            >
              <Image
                src={image.src}
                alt={image.label}
                fill
                sizes="(min-width: 1024px) 33vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-black/10 transition-colors group-hover:bg-black/25" />
              <span className="absolute bottom-4 left-4 font-serif text-sm text-cream/90">
                {image.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
