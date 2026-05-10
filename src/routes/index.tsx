import { createFileRoute, Link } from "@tanstack/react-router";
import { TubesBackground } from "@/components/TubesBackground";
import { Nav, Footer } from "@/components/SiteChrome";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "New Expert Hair Salon — Premium Grooming Studio" },
      { name: "description", content: "Premium hair salon offering expert cuts, styling, grooming and spa services. Book your slot online." },
      { property: "og:title", content: "New Expert Hair Salon" },
      { property: "og:description", content: "Premium grooming studio. Book your chair online." },
    ],
  }),
});

function Index() {
  return (
    <div className="bg-charcoal text-warm-white min-h-screen">
      <Nav />

      {/* HERO */}
      <section className="relative h-screen w-full">
        <TubesBackground className="absolute inset-0">
          <div className="relative h-screen w-full flex flex-col justify-center px-6 md:px-12">
            <div className="max-w-7xl">
              <p className="font-body text-xs tracking-[0.4em] uppercase text-gold mb-6">Est. Premium Grooming</p>
              <h1 className="font-display uppercase leading-[0.85] tracking-tighter text-[18vw] md:text-[14vw]">
                <span className="block gold-gradient">New Expert</span>
                <span className="block text-outline">Hair Salon</span>
              </h1>
              <div className="mt-10 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
                <p className="max-w-sm text-sm text-warm-white/70 uppercase tracking-widest">
                  Where precision meets craft. A modern sanctuary for the discerning gentleman.
                </p>
                <Link
                  to="/booking"
                  className="inline-flex items-center gap-3 px-8 py-4 border border-gold text-gold uppercase tracking-[0.25em] text-xs hover:bg-gold hover:text-charcoal transition-all duration-500"
                >
                  Reserve Your Slot →
                </Link>
              </div>
            </div>
          </div>
        </TubesBackground>
      </section>

      {/* SERVICES */}
      <section className="px-6 md:px-12 py-32 bg-warm-white text-charcoal">
        <div className="max-w-7xl mx-auto">
          <p className="font-body text-xs tracking-[0.4em] uppercase text-rose mb-4">Our Craft</p>
          <h2 className="font-display uppercase text-6xl md:text-8xl lg:text-9xl leading-[0.9] tracking-tighter">
            Selected <span className="italic font-serif font-light text-taupe normal-case">services</span>
          </h2>

          <div className="mt-20 grid md:grid-cols-2 gap-x-16 gap-y-2">
            {[
              ["Hair cut", "₹ 100"],
              ["Shaving", "₹ 50"],
              ["Facial o3+", "₹ 3000"],
              ["D tan", "₹ 250"],
              ["Hair straight", "₹ 1500"],
              ["Hair spa (Stream)", "₹ 500"],
              ["Hair colour", "Starting ₹ 250"],
            ].map(([name, price]) => (
              <div key={name} className="group flex items-center justify-between py-6 border-b border-charcoal/10">
                <div className="flex items-center gap-4">
                  <span className="block w-10 group-hover:w-16 transition-all duration-500 h-px bg-charcoal" />
                  <span className="text-xl md:text-2xl font-serif">{name}</span>
                </div>
                <span className="text-sm tracking-widest uppercase text-taupe">{price}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED */}
      <section className="px-6 md:px-12 py-32 bg-charcoal">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute -left-6 -top-6 w-full h-full bg-gold/20" />
            <img src="/gallery/salon-1.jpeg" alt="Salon interior" className="relative w-full aspect-[4/5] object-cover grayscale" />
          </div>
          <div>
            <p className="font-display uppercase tracking-widest text-gold text-sm mb-6">The Studio</p>
            <h3 className="font-display uppercase text-4xl md:text-6xl leading-[0.95] tracking-tighter">
              A space designed for ritual, not routine.
            </h3>
            <p className="mt-8 text-taupe font-serif text-lg leading-relaxed">
              Step into a curated environment where every detail — from the wood-textured walls to the ambient lighting — elevates the simple act of grooming into a moment of indulgence.
            </p>
            <Link to="/gallery" className="mt-10 inline-flex items-center gap-3 text-gold uppercase tracking-[0.25em] text-xs group">
              Explore the gallery
              <span className="transition-transform duration-300 group-hover:translate-x-2">→</span>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
