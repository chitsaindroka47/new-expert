import { Link } from "@tanstack/react-router";

export function Nav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-5 flex items-center justify-between" style={{ mixBlendMode: "difference" }}>
      <Link to="/" className="flex items-center gap-3">
        <img src="/logo.png" alt="New Expert Hair Salon" className="h-10 w-auto" />
        <span className="font-display text-xl tracking-widest text-white hidden sm:block">NEW EXPERT</span>
      </Link>
      <div className="flex items-center gap-6 md:gap-10 text-[11px] tracking-[0.2em] uppercase text-white">
        <Link to="/" activeOptions={{ exact: true }} className="hover:text-[#C9A96E] transition-colors" activeProps={{ className: "text-[#C9A96E]" }}>Home</Link>
        <Link to="/gallery" className="hover:text-[#C9A96E] transition-colors" activeProps={{ className: "text-[#C9A96E]" }}>Gallery</Link>
        <Link to="/booking" className="hover:text-[#C9A96E] transition-colors" activeProps={{ className: "text-[#C9A96E]" }}>Booking</Link>
        <Link to="/contact" className="hover:text-[#C9A96E] transition-colors" activeProps={{ className: "text-[#C9A96E]" }}>Contact</Link>
      </div>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="bg-charcoal text-warm-white px-6 md:px-12 pt-24 pb-8 border-t border-border">
      <h2 className="font-display uppercase text-6xl md:text-8xl lg:text-9xl leading-none tracking-tighter">
        Book Your <span className="gold-gradient">Chair</span>
      </h2>
      <div className="mt-10 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <a href="tel:+918504804767" className="text-2xl md:text-4xl text-gold underline underline-offset-8 decoration-1">+91 85048 04767</a>
        <div className="text-sm text-muted-foreground max-w-sm">
          New Expert Hair Salon · Premium grooming, modern style.
        </div>
      </div>
      <div className="mt-16 pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
        <span>© {new Date().getFullYear()} New Expert Hair Salon</span>
        <div className="flex gap-6">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
        </div>
      </div>
    </footer>
  );
}
