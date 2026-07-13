import Image from "next/image";

const items = [
  {
    name: "Cappuccino",
    description: "Espresso, lait vapeur et mousse légère.",
    price: "5,00 $",
    image: "/images/menu/cappuccino.webp",
  },
  {
    name: "Flat white",
    description: "Espresso intense et lait finement texturé.",
    price: "5,00 $",
    image: "/images/menu/flat-white.webp",
  },
  {
    name: "Latte",
    description: "Espresso et lait vapeur crémeux.",
    price: "5,75 $",
    image: "/images/menu/cafe-latte.webp",
  },
  {
    name: "Matcha",
    description: "Matcha et lait vapeur.",
    price: "6,00 $",
    image: "/images/menu/matcha-latte.webp",
  },
  {
    name: "Chai",
    description: "Thé chai épicé et lait vapeur.",
    price: "5,75 $",
    image: "/images/menu/chai-latte.webp",
  },
  {
    name: "Cold brew",
    description: "Café infusé à froid.",
    price: "4,50 $",
    image: "/images/menu/cold-brew.webp",
  },
];

export default function Menu() {
  return (
    <section id="menu" className="bg-cream-dark py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-xl text-center">
          <p className="text-sm tracking-[0.3em] uppercase text-gold">
            Notre menu
          </p>
          <h2 className="mt-4 font-serif text-3xl text-espresso sm:text-4xl">
            Les favoris de la maison
          </h2>
          <p className="mt-4 text-coffee-light">
            Une sélection de boissons et de pâtisseries préparées chaque jour
            avec des produits de qualité.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div
              key={item.name}
              className="group flex flex-col rounded-2xl border border-beige bg-cream p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="relative mb-5 h-32 w-full overflow-hidden rounded-xl">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-serif text-lg text-espresso">
                  {item.name}
                </h3>
                <span className="whitespace-nowrap font-serif text-lg text-gold">
                  {item.price}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-coffee-light">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
