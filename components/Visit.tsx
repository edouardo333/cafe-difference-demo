const hours = [
  { day: "Lundi", time: "8 h 00 – 16 h 00" },
  { day: "Mardi", time: "8 h 00 – 16 h 00" },
  { day: "Mercredi", time: "8 h 00 – 16 h 00" },
  { day: "Jeudi", time: "8 h 00 – 16 h 00" },
  { day: "Vendredi", time: "8 h 00 – 15 h 00" },
  { day: "Samedi", time: "Fermé" },
  { day: "Dimanche", time: "Fermé" },
];

const googleMapsUrl =
  "https://www.google.com/maps/place/Caf%C3%A9+Diff%C3%A9rance/@45.5027028,-73.5649807,16z/data=!3m1!4b1!4m6!3m5!1s0x4cc91a5b01eba59d:0x414a7a8b3c5be20b!8m2!3d45.5026997!4d-73.5628155!16s%2Fg%2F1hc40vd40?entry=ttu";
const googleMapsEmbedUrl =
  "https://www.google.com/maps?q=Caf%C3%A9%20Diff%C3%A9rance%2C%20449%20Avenue%20Viger%20Ouest%2C%20Montr%C3%A9al%2C%20QC&output=embed";
const instagramUrl = "https://www.instagram.com/cafedifferance/?hl=fr";

export default function Visit() {
  return (
    <section id="visite" className="bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-xl text-center">
          <p className="text-sm tracking-[0.3em] uppercase text-gold">
            Nous trouver
          </p>
          <h2 className="mt-4 font-serif text-3xl text-espresso sm:text-4xl">
            Venez nous visiter
          </h2>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-beige">
            <iframe
              src={googleMapsEmbedUrl}
              title="Carte Google Maps de Café Différance"
              className="h-full min-h-[400px] w-full rounded-[inherit]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="space-y-8">
            <div>
              <h3 className="font-serif text-lg text-espresso">Adresse</h3>
              <p className="mt-2 text-coffee-light">
                449 avenue Viger Ouest
                <br />
                Montréal, QC H2Z 2B8
              </p>
            </div>

            <div>
              <h3 className="font-serif text-lg text-espresso">Horaires</h3>
              <dl className="mt-2 space-y-1 text-coffee-light">
                {hours.map((h) => (
                  <div key={h.day} className="flex justify-between gap-4 sm:max-w-xs">
                    <dt>{h.day}</dt>
                    <dd>{h.time}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <h3 className="font-serif text-lg text-espresso">Téléphone</h3>
              <p className="mt-2 text-coffee-light">
                <a href="tel:+15144195415" className="hover:text-gold transition-colors">
                  (514) 419-5415
                </a>
              </p>
            </div>

            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-full bg-gold px-6 py-3 text-sm font-medium text-cream transition-colors hover:bg-coffee-light"
              >
                Itinéraire Google Maps
              </a>
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-full border border-coffee-light/40 px-6 py-3 text-sm font-medium text-espresso transition-colors hover:border-gold hover:text-gold"
              >
                Suivez-nous sur Instagram
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
