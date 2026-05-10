import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Nav, Footer } from "@/components/SiteChrome";

export const Route = createFileRoute("/booking")({
  component: Booking,
  head: () => ({
    meta: [
      { title: "Book a Slot — New Expert Hair Salon" },
      { name: "description", content: "Reserve your grooming slot at New Expert Hair Salon. View available and booked time slots." },
      { property: "og:title", content: "Book a Slot — New Expert Hair Salon" },
      { property: "og:description", content: "Reserve your grooming slot online." },
    ],
  }),
});

const SERVICES = [
  "Signature Haircut",
  "Beard Sculpt & Trim",
  "Hair Color",
  "Hair Spa",
  "Royal Shave",
  "Facial / Cleanup",
  "Head Massage",
];

const TIME_SLOTS = [
  "10:00", "10:45", "11:30", "12:15",
  "13:00", "13:45", "14:30", "15:15",
  "16:00", "16:45", "17:30", "18:15",
  "19:00", "19:45",
];

type Booking = {
  id: string;
  name: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  createdAt: number;
};

const STORAGE_KEY = "newexpert_bookings_v1";

function loadBookings(): Booking[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveBookings(b: Booking[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(b));
}

function todayStr() {
  const d = new Date();
  return d.toISOString().slice(0, 10);
}

function Booking() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [date, setDate] = useState(todayStr());
  const [time, setTime] = useState<string>("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(SERVICES[0]);
  const [confirm, setConfirm] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setBookings(loadBookings());
  }, []);

  const bookedForDate = useMemo(
    () => new Set(bookings.filter((b) => b.date === date).map((b) => b.time)),
    [bookings, date]
  );

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setConfirm(null);
    if (!time) return setError("Please select a time slot.");
    if (!name.trim() || !phone.trim()) return setError("Name and phone are required.");
    if (bookedForDate.has(time)) return setError("That slot was just taken. Please pick another.");

    const newBooking: Booking = {
      id: crypto.randomUUID(),
      name: name.trim(),
      phone: phone.trim(),
      service,
      date,
      time,
      createdAt: Date.now(),
    };
    const next = [...bookings, newBooking];
    setBookings(next);
    saveBookings(next);
    setConfirm(`Confirmed: ${name.trim()} — ${service} on ${date} at ${time}`);
    setName("");
    setPhone("");
    setTime("");
  };

  const cancel = (id: string) => {
    const next = bookings.filter((b) => b.id !== id);
    setBookings(next);
    saveBookings(next);
  };

  const dateBookings = bookings
    .filter((b) => b.date === date)
    .sort((a, b) => a.time.localeCompare(b.time));

  return (
    <div className="bg-charcoal text-warm-white min-h-screen">
      <Nav />
      <section className="px-6 md:px-12 pt-40 pb-16">
        <div className="max-w-7xl mx-auto">
          <p className="font-body text-xs tracking-[0.4em] uppercase text-gold mb-4">Reserve Your Chair</p>
          <h1 className="font-display uppercase text-7xl md:text-9xl leading-[0.85] tracking-tighter">
            <span className="gold-gradient">Book</span> a slot
          </h1>
          <p className="mt-6 max-w-xl text-taupe font-serif text-lg">
            Choose a date and time that works for you. We confirm every reservation manually — pick your slot below.
          </p>
        </div>
      </section>

      <section className="px-6 md:px-12 pb-32">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-[1.2fr_1fr] gap-12">
          {/* Form / slots */}
          <form onSubmit={submit} className="border border-border p-6 md:p-10 bg-card">
            <div className="grid md:grid-cols-2 gap-6">
              <label className="block">
                <span className="text-[11px] uppercase tracking-[0.25em] text-taupe">Date</span>
                <input
                  type="date"
                  value={date}
                  min={todayStr()}
                  onChange={(e) => { setDate(e.target.value); setTime(""); }}
                  className="mt-2 w-full bg-input border border-border px-4 py-3 text-warm-white outline-none focus:border-gold"
                />
              </label>
              <label className="block">
                <span className="text-[11px] uppercase tracking-[0.25em] text-taupe">Service</span>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="mt-2 w-full bg-input border border-border px-4 py-3 text-warm-white outline-none focus:border-gold"
                >
                  {SERVICES.map((s) => <option key={s}>{s}</option>)}
                </select>
              </label>
              <label className="block">
                <span className="text-[11px] uppercase tracking-[0.25em] text-taupe">Full Name</span>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-2 w-full bg-input border border-border px-4 py-3 text-warm-white outline-none focus:border-gold"
                  placeholder="Your name"
                />
              </label>
              <label className="block">
                <span className="text-[11px] uppercase tracking-[0.25em] text-taupe">Phone</span>
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="mt-2 w-full bg-input border border-border px-4 py-3 text-warm-white outline-none focus:border-gold"
                  placeholder="+91 ..."
                />
              </label>
            </div>

            <div className="mt-8">
              <p className="text-[11px] uppercase tracking-[0.25em] text-taupe mb-4">Available Time Slots</p>
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2">
                {TIME_SLOTS.map((t) => {
                  const taken = bookedForDate.has(t);
                  const selected = time === t;
                  return (
                    <button
                      type="button"
                      key={t}
                      disabled={taken}
                      onClick={() => setTime(t)}
                      className={`px-3 py-3 text-sm tracking-widest border transition-all ${
                        taken
                          ? "border-border bg-secondary/40 text-muted-foreground line-through cursor-not-allowed"
                          : selected
                          ? "border-gold bg-gold text-charcoal"
                          : "border-border hover:border-gold"
                      }`}
                    >
                      {t}
                    </button>
                  );
                })}
              </div>
            </div>

            {error && <p className="mt-6 text-sm text-destructive">{error}</p>}
            {confirm && <p className="mt-6 text-sm text-gold">{confirm}</p>}

            <button
              type="submit"
              className="mt-8 w-full md:w-auto px-10 py-4 border border-gold text-gold uppercase tracking-[0.25em] text-xs hover:bg-gold hover:text-charcoal transition-all"
            >
              Confirm Booking →
            </button>
          </form>

          {/* Booked list */}
          <aside>
            <p className="text-[11px] uppercase tracking-[0.25em] text-taupe mb-4">Booked on {date}</p>
            <div className="border border-border bg-card divide-y divide-border">
              {dateBookings.length === 0 && (
                <p className="p-6 text-sm text-muted-foreground">No bookings yet for this date.</p>
              )}
              {dateBookings.map((b) => (
                <div key={b.id} className="p-5 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-display text-xl text-gold">{b.time}</p>
                    <p className="text-sm">{b.name} · <span className="text-taupe">{b.service}</span></p>
                    <p className="text-xs text-muted-foreground">{b.phone}</p>
                  </div>
                  <button
                    onClick={() => cancel(b.id)}
                    className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground hover:text-destructive"
                  >
                    Cancel
                  </button>
                </div>
              ))}
            </div>
            <p className="mt-4 text-[11px] text-muted-foreground">
              Bookings are stored locally and managed by the salon manually.
            </p>
          </aside>
        </div>
      </section>

      <Footer />
    </div>
  );
}
