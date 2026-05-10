import { createFileRoute } from "@tanstack/react-router";
import { Nav, Footer } from "@/components/SiteChrome";

export const Route = createFileRoute("/contact")({
  component: Contact,
  head: () => ({
    meta: [
      { title: "Contact & Location — New Expert Hair Salon" },
      { name: "description", content: "Visit New Expert Hair Salon. Find directions, hours and contact details." },
      { property: "og:title", content: "Contact — New Expert Hair Salon" },
      { property: "og:description", content: "Visit our salon — directions, hours and contact details." },
    ],
  }),
});

const LAT = 26.65181;
const LNG = 74.03147;
const PHONE_DISPLAY = "+91 85048 04767";

function Contact() {
  const mapSrc = `https://www.google.com/maps?q=${LAT},${LNG}&hl=en&z=17&output=embed`;
  const directionsHref = `https://www.google.com/maps/dir/?api=1&destination=${LAT},${LNG}`;

  return (
    <div className="bg-charcoal text-warm-white min-h-screen">
      <Nav />
      <section className="px-6 md:px-12 pt-40 pb-16">
        <div className="max-w-7xl mx-auto">
          <p className="font-body text-xs tracking-[0.4em] uppercase text-gold mb-4">Visit Us</p>
          <h1 className="font-display uppercase text-7xl md:text-9xl leading-[0.85] tracking-tighter">
            Find <span className="text-outline">the studio</span>
          </h1>
        </div>
      </section>

      <section className="px-6 md:px-12 pb-32">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-[1fr_1.3fr] gap-12">
          <div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.25em] text-taupe">Phone / Coordinates</p>
              <p className="mt-2 font-display text-2xl md:text-3xl text-gold break-all">{PHONE_DISPLAY}</p>
            </div>
            <div className="mt-10">
              <p className="text-[11px] uppercase tracking-[0.25em] text-taupe">Address</p>
              <p className="mt-2 font-serif text-xl">New Expert Hair Salon</p>
              <p className="text-muted-foreground text-sm mt-1">{LAT}° N, {LNG}° E</p>
            </div>
            <div className="mt-10">
              <p className="text-[11px] uppercase tracking-[0.25em] text-taupe">Hours</p>
              <ul className="mt-2 space-y-1 font-serif text-lg">
                <li>Mon — Sat · 10:00 — 21:00</li>
                <li>Sunday · 10:00 — 18:00</li>
              </ul>
            </div>
            <a
              href={directionsHref}
              target="_blank"
              rel="noreferrer"
              className="mt-10 inline-flex items-center gap-3 px-8 py-4 border border-gold text-gold uppercase tracking-[0.25em] text-xs hover:bg-gold hover:text-charcoal transition-all"
            >
              Get Directions →
            </a>
          </div>

          <div className="border border-border overflow-hidden bg-card">
            <iframe
              title="New Expert Hair Salon location"
              src={mapSrc}
              width="100%"
              height="500"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              style={{ border: 0, filter: "grayscale(0.3) contrast(1.05)" }}
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
