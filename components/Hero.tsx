import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="accueil"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-espresso"
    >
      <Image
        src="/images/hero/hero-2.webp"
        alt="Ambiance chaleureuse du Café Différance à Montréal"
        fill
        preload
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/35" />

      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center text-cream">
        <h1
          className="animate-fade-up font-serif text-5xl leading-tight sm:text-6xl md:text-7xl"
        >
          Café Différance
        </h1>
        <p
          className="animate-fade-up mx-auto mt-6 max-w-xl text-base leading-relaxed text-cream/85 sm:text-lg"
          style={{ animationDelay: "0.1s" }}
        >
          Cafés de spécialité, lattés et pâtisseries préparés avec soin au
          cœur de Montréal.
        </p>

        <div
          className="animate-fade-up mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          style={{ animationDelay: "0.3s" }}
        >
          <a
            href="#menu"
            className="w-full rounded-full bg-gold px-8 py-3.5 text-sm font-medium tracking-wide text-cream transition-colors hover:bg-coffee-light sm:w-auto"
          >
            Voir le menu
          </a>
          <a
            href="#visite"
            className="w-full rounded-full border border-cream/50 px-8 py-3.5 text-sm font-medium tracking-wide text-cream transition-colors hover:border-cream hover:bg-cream/10 sm:w-auto"
          >
            Nous trouver
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-cream/60">
        <div className="h-9 w-5 rounded-full border border-cream/40 p-1">
          <div className="h-1.5 w-1.5 animate-bounce rounded-full bg-gold" />
        </div>
      </div>
    </section>
  );
}
