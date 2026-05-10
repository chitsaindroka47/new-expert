import { createFileRoute } from "@tanstack/react-router";
import { Nav, Footer } from "@/components/SiteChrome";

export const Route = createFileRoute("/gallery")({
  component: Gallery,
  head: () => ({
    meta: [
      { title: "Gallery — New Expert Hair Salon" },
      { name: "description", content: "Take a tour of our premium hair salon studio." },
      { property: "og:title", content: "Gallery — New Expert Hair Salon" },
      { property: "og:description", content: "Inside the New Expert Hair Salon studio." },
      { property: "og:image", content: "/gallery/salon-1.jpeg" },
    ],
  }),
});

const images = [
  { src: "/gallery/salon-1.jpeg", title: "The Main Floor" },
  { src: "/gallery/salon-2.jpeg", title: "Live Service" },
  { src: "/gallery/salon-3.jpeg", title: "Reception View" },
  { src: "/gallery/salon-4.jpeg", title: "VIP Lounge" },
];

function Gallery() {
  return (
    <div className="bg-warm-white text-charcoal min-h-screen">
      <Nav />
      <section className="px-6 md:px-12 pt-40 pb-24">
        <div className="max-w-7xl mx-auto">
          <p className="font-body text-xs tracking-[0.4em] uppercase text-rose mb-4">Inside the Studio</p>
          <h1 className="font-display uppercase text-7xl md:text-9xl leading-[0.85] tracking-tighter">
            The <span className="italic font-serif font-light text-taupe normal-case">gallery</span>
          </h1>
        </div>
      </section>

      {/* Video Tour */}
      <section className="px-6 md:px-12 pb-20">
        <div className="max-w-7xl mx-auto">
          <p className="font-display uppercase tracking-widest text-xs text-taupe mb-4">— Studio Tour</p>
          <div className="relative w-full overflow-hidden bg-charcoal">
            <video
              src="/gallery/salon-tour.mp4"
              controls
              playsInline
              className="w-full aspect-video object-cover"
            />
          </div>
        </div>
      </section>

      {/* Masonry */}
      <section className="px-6 md:px-12 pb-32">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-6 md:gap-10">
          {images.map((img, i) => (
            <div
              key={img.src}
              className={`group relative overflow-hidden ${i % 2 === 1 ? "md:mt-16" : ""}`}
            >
              <img
                src={img.src}
                alt={img.title}
                className="w-full aspect-[4/5] object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-charcoal/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <span className="w-24 h-24 rounded-full border border-warm-white text-warm-white flex items-center justify-center font-display tracking-[0.25em] text-xs">
                  VIEW
                </span>
              </div>
              <div className="mt-4 flex justify-between text-xs uppercase tracking-[0.25em] text-taupe">
                <span>{img.title}</span>
                <span>0{i + 1}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
