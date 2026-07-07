"use client";
import Link from "next/link";
import {
  Menu,
  Search,
  Heart,
  ShoppingBag,
  Camera,
  AtSign,
  Play,
  Pin,
  Music2,
  ChevronRight,
  X,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { PaymentBadges } from "./payment-badges";
const nav = [
  ["Candles", "/shop?category=Candles"],
  ["Wax Melts", "/shop?category=Wax%20Melts"],
  ["Diffusers", "/shop?category=Reed%20Diffusers"],
  ["Room Sprays", "/shop?category=Room%20Sprays"],
  ["Gift Sets", "/gift-guide"],
  ["Scent Guide", "/scent-guide"],
  ["About", "/about"],
];
export function Header() {
  const { cart, wishlist } = useStore();
  const [open, setOpen] = useState(false),
    [search, setSearch] = useState(false),
    [q, setQ] = useState("");
  const router = useRouter();
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!q.trim()) return;
    try {
      const old: string[] = JSON.parse(
        localStorage.getItem("embernote-searches") || "[]",
      );
      localStorage.setItem(
        "embernote-searches",
        JSON.stringify([q, ...old.filter((x) => x !== q)].slice(0, 5)),
      );
    } catch {}
    setSearch(false);
    router.push(`/search?q=${encodeURIComponent(q)}`);
  };
  return (
    <>
      <div className="bg-[#3b2921] px-4 py-2 text-center text-xs text-[#f6e8d5]">
        Gift-ready packaging • Clean home fragrance essentials
      </div>
      <header className="sticky top-0 z-40 border-b bg-[#fffaf3]/95 backdrop-blur">
        <div className="container flex h-16 items-center justify-between">
          <button
            onClick={() => setOpen(!open)}
            className="p-2 lg:hidden"
            aria-label="Open menu"
          >
            <Menu />
          </button>
          <Link href="/" className="font-serif text-2xl tracking-[.12em]">
            EMBERNOTE
          </Link>
          <nav className="hidden items-center gap-5 text-xs font-medium lg:flex">
            {nav.map((x) => (
              <Link href={x[1]} key={x[0]}>
                {x[0]}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setSearch(true)}
              aria-label="Search"
              className="p-2"
            >
              <Search className="h-5 w-5" />
            </button>
            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className="relative p-2"
            >
              <Heart className="h-5 w-5" />
              {wishlist.length > 0 && (
                <b className="absolute right-0 top-0 rounded-full bg-brand px-1 text-[9px] text-white">
                  {wishlist.length}
                </b>
              )}
            </Link>
            <Link href="/cart" aria-label="Cart" className="relative p-2">
              <ShoppingBag className="h-5 w-5" />
              {cart.length > 0 && (
                <b className="absolute right-0 top-0 rounded-full bg-brand px-1 text-[9px] text-white">
                  {cart.reduce((a, i) => a + i.qty, 0)}
                </b>
              )}
            </Link>
          </div>
        </div>
        {open && (
          <nav className="border-t bg-[#fffaf3] p-5 lg:hidden">
            {nav.map((x) => (
              <Link
                onClick={() => setOpen(false)}
                className="flex justify-between border-b py-4"
                href={x[1]}
                key={x[0]}
              >
                {x[0]}
                <ChevronRight className="h-4 w-4" />
              </Link>
            ))}
          </nav>
        )}
      </header>
      {search && (
        <div className="fixed inset-0 z-50 bg-[#fffaf3]/95 p-5">
          <div className="mx-auto max-w-3xl">
            <button
              onClick={() => setSearch(false)}
              className="ml-auto block p-3"
              aria-label="Close search"
            >
              <X />
            </button>
            <form
              onSubmit={submit}
              className="mt-16 flex border-b-2 border-ink"
            >
              <label className="sr-only" htmlFor="header-search">
                Search products
              </label>
              <input
                id="header-search"
                aria-label="Search products"
                autoFocus
                value={q}
                onChange={(e) => setQ(e.target.value)}
                className="w-full bg-transparent py-5 font-serif text-3xl outline-none"
                placeholder="Try amber, bedroom, or diffuser…"
              />
              <button aria-label="Submit search">
                <Search />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
const socials = [
  ["Instagram", "https://instagram.com", Camera],
  ["X", "https://x.com", AtSign],
  ["YouTube", "https://youtube.com", Play],
  ["Pinterest", "https://pinterest.com", Pin],
  ["TikTok", "https://tiktok.com", Music2],
] as const;
const legal = [
  ["Privacy Policy", "/privacy-policy"],
  ["Terms & Conditions", "/terms-and-conditions"],
  ["Refund Policy", "/refund-policy"],
  ["Shipping Policy", "/shipping-policy"],
  ["Contact", "/contact"],
];
export function Footer() {
  return (
    <footer className="mt-20 bg-[#2f211b] text-white">
      <div className="container grid gap-10 py-14 md:grid-cols-5">
        <div className="md:col-span-2">
          <div className="font-serif text-2xl tracking-[.12em]">EMBERNOTE</div>
          <p className="mt-4 text-sm text-stone-400">
            Warm scents for slower rooms.
          </p>
          <div className="mt-5 flex gap-2">
            {socials.map(([label, url, Icon]) => (
              <a
                key={label}
                aria-label={label}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/20 p-2 hover:bg-white hover:text-ink"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h3 className="font-semibold">Shop</h3>
          {[
            ["Candles", "/shop?category=Candles"],
            ["Wax Melts", "/shop?category=Wax%20Melts"],
            ["Gift Sets", "/gift-guide"],
          ].map((x) => (
            <Link
              className="mt-3 block text-sm text-stone-400"
              href={x[1]}
              key={x[0]}
            >
              {x[0]}
            </Link>
          ))}
        </div>
        <div>
          <h3 className="font-semibold">Guides</h3>
          {[
            ["Scent Guide", "/scent-guide"],
            ["Scent Finder", "/scent-finder"],
            ["Care & Safety", "/care-and-safety"],
            ["About", "/about"],
          ].map((x) => (
            <Link
              className="mt-3 block text-sm text-stone-400"
              href={x[1]}
              key={x[0]}
            >
              {x[0]}
            </Link>
          ))}
        </div>
        <div>
          <h3 className="font-semibold">Legal & Help</h3>
          {legal.map((x) => (
            <Link
              className="mt-3 block text-sm text-stone-400"
              href={x[1]}
              key={x[0]}
            >
              {x[0]}
            </Link>
          ))}
        </div>
      </div>
      <div className="container flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 text-xs text-stone-500 md:flex-row">
        <span>© 2026 Embernote. All rights reserved.</span>
        <PaymentBadges />
      </div>
    </footer>
  );
}
