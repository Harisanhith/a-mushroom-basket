"use client";

import { useMemo, useState } from "react";

type Product = {
  name: string;
  price: number;
  note: string;
  badge: string;
  image: string;
};

type CartItem = {
  name: string;
  price: number;
  quantity: number;
};

const products: Product[] = [
  {
    name: "Cordyceps · 10g",
    price: 700,
    note: "Starter pack · Perfect for tasting and tea",
    badge: "Fresh harvest",
    image:
      "https://images.unsplash.com/photo-1528825871115-3581a5387919?auto=format&fit=crop&w=900&q=70",
  },
  {
    name: "Cordyceps · 50g",
    price: 3500,
    note: "Most popular · Balanced value and potency",
    badge: "Bestseller",
    image:
      "https://images.unsplash.com/photo-1601049313729-4726f8141040?auto=format&fit=crop&w=900&q=70",
  },
  {
    name: "Cordyceps · 100g",
    price: 7000,
    note: "Value pack · Frequent use and infusions",
    badge: "Value pack",
    image:
      "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=900&q=70",
  },
];

const formatPrice = (value: number) => `Rs ${value.toLocaleString("en-IN")}`;

export default function Home() {
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.name === product.name);
      if (existing) {
        return prev.map((item) =>
          item.name === product.name
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { name: product.name, price: product.price, quantity: 1 }];
    });
  };

  const totalItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const totalPrice = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-900 text-slate-100">
      <main className="relative mx-auto flex max-w-6xl flex-col gap-12 px-4 pb-20 pt-8 sm:px-8 lg:px-10">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -left-10 top-10 h-48 w-48 rounded-full bg-emerald-500/10 blur-3xl" />
          <div className="absolute bottom-10 right-0 h-64 w-64 rounded-full bg-amber-400/10 blur-3xl" />
          <div className="absolute left-1/2 top-1/3 h-24 w-24 -translate-x-1/2 rounded-full border border-emerald-300/20 bg-emerald-300/10 blur-2xl" />
        </div>

        <div className="relative rounded-2xl border border-emerald-300/15 bg-gradient-to-r from-emerald-700 via-emerald-600 to-amber-500 px-6 py-6 text-white shadow-2xl">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl bg-white/15 backdrop-blur">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/5/52/Cordyceps_militaris_BioBotanica.jpg"
                  alt="Cordyceps militaris"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-100">A Mushroom Basket</p>
                <p className="text-lg font-extrabold">Cordyceps for India</p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-emerald-50">
              <span className="rounded-full bg-white/15 px-3 py-1">Lab-grown</span>
              <span className="rounded-full bg-white/15 px-3 py-1">Batch tested</span>
              <span className="rounded-full bg-white/15 px-3 py-1">Ships PAN India</span>
              <div className="flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-sm font-bold">
                <span role="img" aria-label="cart">🛒</span>
                <span>
                  {totalItems} item{totalItems === 1 ? "" : "s"} · {formatPrice(totalPrice)}
                </span>
              </div>
            </div>
          </div>
          {cart.length > 0 && (
            <div className="mt-4 grid gap-2 rounded-xl border border-white/10 bg-white/5 p-3 text-sm text-emerald-50">
              {cart.map((item) => (
                <div key={item.name} className="flex items-center justify-between">
                  <span className="font-semibold">{item.name}</span>
                  <span className="text-emerald-100">
                    x{item.quantity} · {formatPrice(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <section className="relative grid gap-6 rounded-2xl border border-emerald-300/15 bg-white/5 p-6 shadow-2xl backdrop-blur sm:grid-cols-2 sm:items-center">
          <div className="space-y-4">
            <p className="inline-flex rounded-full bg-amber-300/20 px-3 py-1 text-xs font-semibold text-amber-200">
              A Mushroom Basket · Cordyceps Militaris
            </p>
            <h2 className="text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
              Fresh, lab-grown cordyceps. Shipped across India.
            </h2>
            <p className="max-w-2xl text-lg text-slate-200/90">
              Grown in sterile labs, batch-tested, and packed for maximum potency. Reliable supply, transparent labels, and quick delivery.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#products"
                className="inline-flex h-12 items-center justify-center rounded-full bg-amber-400 px-6 text-base font-semibold text-slate-900 shadow transition hover:bg-amber-300"
              >
                Shop cordyceps
              </a>
              <a
                href="#assurance"
                className="inline-flex h-12 items-center justify-center rounded-full border border-emerald-300/40 px-6 text-base font-semibold text-emerald-100 transition hover:border-emerald-200 hover:bg-emerald-300/10"
              >
                Quality & safety
              </a>
            </div>
            <div className="flex flex-wrap gap-3 text-sm text-emerald-50/90">
              <span className="rounded-full bg-emerald-500/20 px-3 py-1 font-semibold text-emerald-100">GST invoice</span>
              <span className="rounded-full bg-amber-400/20 px-3 py-1 font-semibold text-amber-100">COD available</span>
              <span className="rounded-full bg-blue-400/20 px-3 py-1 font-semibold text-blue-100">Ships in 2-4 days</span>
              <span className="rounded-full bg-white/10 px-3 py-1 font-semibold text-white">Batch IDs on label</span>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-2xl border border-emerald-300/20 bg-white/10 p-5 shadow-lg">
            <div className="pointer-events-none absolute -left-10 top-0 h-32 w-32 rounded-full bg-amber-300/20 blur-2xl" />
            <div className="mb-3 overflow-hidden rounded-xl border border-emerald-300/20">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/5/52/Cordyceps_militaris_BioBotanica.jpg"
                alt="Cordyceps militaris"
                className="h-40 w-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-amber-100">Featured batch · Harvest 2025</p>
              <span className="rounded-full bg-emerald-500/30 px-3 py-1 text-xs font-semibold text-emerald-50">In stock</span>
            </div>
            <div className="mt-3 space-y-2">
              <p className="text-xl font-semibold text-white">Cordyceps Militaris · 50g</p>
              <p className="text-sm text-emerald-50/80">Freeze-dried to preserve beta-glucans. Packed in light-safe pouches.</p>
              <p className="text-2xl font-bold text-amber-300">{formatPrice(3500)}</p>
              <div className="flex gap-3">
                <button
                  className="inline-flex h-11 flex-1 items-center justify-center rounded-full bg-emerald-500 px-4 text-sm font-semibold text-white transition hover:bg-emerald-400"
                  onClick={() => addToCart(products[1])}
                >
                  Add to basket
                </button>
                <button className="inline-flex h-11 items-center justify-center rounded-full border border-emerald-300/40 px-4 text-sm font-semibold text-emerald-100 transition hover:bg-emerald-300/10">
                  Details
                </button>
              </div>
              <p className="text-xs text-emerald-50/70">Prep + dispatch: 2-4 business days · PAN India shipping</p>
            </div>
          </div>
        </section>

        <section
          id="assurance"
          className="grid gap-4 rounded-2xl border border-emerald-300/15 bg-white/5 p-6 shadow-xl backdrop-blur sm:grid-cols-2"
        >
          <div className="space-y-3">
            <p className="text-sm font-semibold uppercase tracking-wide text-amber-200">Assurance</p>
            <h2 className="text-2xl font-bold text-white">Built for Indian customers</h2>
            <p className="text-slate-200/90">
              Lab-grown in controlled environments, batch-tested, and shipped with proper labeling. COD and GST invoices available.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { title: "Lab-grown purity", desc: "Sterile substrate, HEPA-filtered air, consistent temperatures." },
              { title: "Active compounds", desc: "Gentle drying to preserve beta-glucans & cordycepin." },
              { title: "Fast delivery", desc: "Dispatched in 2-4 business days across India." },
              { title: "Transparent labels", desc: "Batch IDs, harvest dates, and storage guidance." },
            ].map((item) => (
              <div key={item.title} className="rounded-xl border border-emerald-300/15 bg-white/5 p-4">
                <p className="text-sm font-semibold text-amber-200">{item.title}</p>
                <p className="text-sm text-slate-200/90">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="products" className="space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-amber-200">Products</p>
              <h2 className="text-2xl font-bold text-white">Cordyceps offerings</h2>
            </div>
            <a
              href="#"
              className="hidden rounded-full border border-emerald-300/30 px-4 py-2 text-sm font-semibold text-emerald-100 transition hover:border-emerald-200 hover:bg-emerald-300/10 sm:inline-flex"
            >
              View all
            </a>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <div
                key={product.name}
                className="flex flex-col justify-between rounded-2xl border border-emerald-300/15 bg-white/5 p-5 shadow-xl backdrop-blur"
              >
                <div className="space-y-2">
                  <div className="overflow-hidden rounded-xl border border-emerald-300/20">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-36 w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex items-center justify-between pt-2">
                    <p className="text-lg font-semibold text-white">{product.name}</p>
                    <span className="rounded-full bg-blue-500/20 px-3 py-1 text-xs font-semibold text-blue-100">
                      {product.badge}
                    </span>
                  </div>
                  <p className="text-sm text-slate-200/80">{product.note}</p>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xl font-bold text-amber-300">{formatPrice(product.price)}</span>
                  <button
                    className="rounded-full bg-emerald-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-400"
                    onClick={() => addToCart(product)}
                  >
                    Add to cart
                  </button>
                </div>
                <p className="mt-2 text-xs text-emerald-50/70">GST billing available · COD on request</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-amber-300/20 bg-gradient-to-r from-slate-950 via-slate-900 to-emerald-900 px-6 py-10 text-white shadow-2xl sm:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-amber-300">Fresh batches weekly</p>
              <h3 className="text-2xl font-bold">Reserve your next shipment</h3>
              <p className="text-sm text-slate-200/90">
                Limited harvests, transparent batch IDs, insulated packaging. Ships PAN India.
              </p>
            </div>
            <button className="inline-flex h-11 items-center justify-center rounded-full bg-amber-400 px-5 text-sm font-semibold text-slate-900 transition hover:bg-amber-300">
              Notify me
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}