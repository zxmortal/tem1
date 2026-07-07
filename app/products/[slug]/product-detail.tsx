"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Heart, ZoomIn, ChevronDown } from "lucide-react";
import { Product, products } from "@/lib/data";
import { useStore } from "@/lib/store";
import {
  Price,
  RatingStars,
  Quantity,
  ProductGrid,
  SectionHeader,
  TrustBadges,
} from "@/components/ui";
export function ProductDetail({ p }: { p: Product }) {
  const [idx, setIdx] = useState(0),
    [q, setQ] = useState(1),
    [color, setColor] = useState(p.colors[0]),
    [size, setSize] = useState(p.sizes[0]),
    [zoom, setZoom] = useState(false);
  const { add, toggleWish, wishlist } = useStore();
  const related = products
    .filter(
      (x) =>
        x.id !== p.id &&
        (x.scentFamily === p.scentFamily ||
          x.mood === p.mood ||
          x.room === p.room),
    )
    .slice(0, 4);
  return (
    <main>
      <div className="container py-6 text-sm text-stone-500">
        <Link href="/">Home</Link> /{" "}
        <Link href={`/shop?category=${encodeURIComponent(p.category)}`}>
          {p.category}
        </Link>{" "}
        / {p.title}
      </div>
      <section className="container grid gap-8 pb-16 md:grid-cols-2">
        <div className="grid grid-cols-[64px_1fr] gap-3">
          <div className="space-y-3">
            {p.images.map((im, i) => (
              <button
                key={im + i}
                onClick={() => setIdx(i)}
                className={`relative aspect-square w-full overflow-hidden rounded-xl ${idx === i ? "ring-2 ring-brand" : ""}`}
              >
                <Image
                  fill
                  className="object-cover"
                  src={im}
                  alt={`${p.title} view ${i + 1}`}
                />
              </button>
            ))}
          </div>
          <button
            onClick={() => setZoom(true)}
            className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-cream"
          >
            <Image
              key={idx}
              priority
              fill
              sizes="50vw"
              className="object-cover"
              src={p.images[idx]}
              alt={`${p.title}, selected product view`}
            />
            <ZoomIn className="absolute bottom-4 right-4 box-content rounded-full bg-white p-2" />
          </button>
        </div>
        <div className="md:pl-8">
          <p className="eyebrow">
            {p.category} · {p.badge}
          </p>
          <h1 className="mt-3 font-serif text-5xl">{p.title}</h1>
          <div className="mt-3 flex items-center justify-between">
            <Price p={p} />
            <RatingStars rating={p.rating} count={p.reviewCount} />
          </div>
          <p className="mt-6 text-lg text-stone-600">{p.shortDescription}</p>
          <dl className="mt-6 grid grid-cols-2 gap-3 text-sm">
            <div>
              <dt className="text-stone-500">Scent family</dt>
              <dd className="font-semibold">{p.scentFamily}</dd>
            </div>
            <div>
              <dt className="text-stone-500">Strength</dt>
              <dd className="font-semibold">{p.strength}</dd>
            </div>
            <div>
              <dt className="text-stone-500">Best room</dt>
              <dd className="font-semibold">{p.room}</dd>
            </div>
            <div>
              <dt className="text-stone-500">Use time</dt>
              <dd className="font-semibold">
                {p.productType === "Candle" ? p.burnTime : p.useDuration}
              </dd>
            </div>
          </dl>
          <div className="mt-7 rounded-2xl bg-cream p-5">
            <h2 className="font-serif text-2xl">Scent note pyramid</h2>
            {[
              ["Top", p.topNotes],
              ["Heart", p.heartNotes],
              ["Base", p.baseNotes],
            ].map((x) => (
              <div
                className="mt-3 flex justify-between border-b pb-2 text-sm"
                key={x[0] as string}
              >
                <b>{x[0]}</b>
                <span>{(x[1] as string[]).join(" · ")}</span>
              </div>
            ))}
          </div>
          <div className="mt-7">
            <b>Vessel: {color}</b>
            <div className="mt-3 flex flex-wrap gap-2">
              {p.colors.map((c) => (
                <button
                  key={c}
                  onClick={() => setColor(c)}
                  className={`rounded-full border px-4 py-2 text-sm ${color === c ? "bg-ink text-white" : ""}`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-6">
            <b>Size: {size}</b>
            <div className="mt-3 flex flex-wrap gap-2">
              {p.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={`rounded-xl border px-4 py-2 ${size === s ? "bg-ink text-white" : ""}`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-7 flex gap-3">
            <Quantity value={q} onChange={setQ} />
            <button
              disabled={!p.stock}
              onClick={() => add(p, q, color, size)}
              className="btn-primary flex-1"
            >
              {p.stock ? "Add to Cart" : "Notify me"}
            </button>
            <button
              onClick={() => toggleWish(p.id)}
              aria-label="Add to wishlist"
              className="rounded-full border p-3"
            >
              <Heart
                className={
                  wishlist.includes(p.id) ? "fill-brand text-brand" : ""
                }
              />
            </button>
          </div>
          <Link
            href="/checkout"
            onClick={() => p.stock && add(p, q, color, size)}
            className="btn-secondary mt-3 w-full"
          >
            Buy now
          </Link>
          <div className="mt-5">
            <TrustBadges />
          </div>
          <div className="mt-8 border-t">
            {[
              ["Description", p.description],
              ["Scent Notes", p.scentNotes.join(", ")],
              ["Wax / Formula Details", p.ingredientsSummary],
              [
                "Burn Time / Use Duration",
                p.productType === "Candle" ? p.burnTime : p.useDuration,
              ],
              [
                "Care and Safety",
                p.careInstructions.concat(p.safetyNotes).join(" · "),
              ],
              [
                "Shipping and Returns",
                "Review the Shipping and Refund policies for delivery rates and full details.",
              ],
              [
                "Gift Packaging",
                "Gift-ready presentation is available as a checkout UI option.",
              ],
            ].map(([a, b]) => (
              <details className="group border-b py-5" key={a}>
                <summary className="flex cursor-pointer list-none justify-between font-semibold">
                  {a}
                  <ChevronDown className="h-4 w-4 group-open:rotate-180" />
                </summary>
                <p className="pt-3 text-sm leading-6 text-stone-600">{b}</p>
                {a === "Care and Safety" && (
                  <Link
                    className="mt-3 inline-block text-sm underline"
                    href="/care-and-safety"
                  >
                    Read full care guide
                  </Link>
                )}
              </details>
            ))}
          </div>
        </div>
      </section>
      {zoom && (
        <button
          onClick={() => setZoom(false)}
          aria-label="Close enlarged image"
          className="fixed inset-0 z-50 bg-black/90"
        >
          <Image
            fill
            className="object-contain p-8"
            src={p.images[idx]}
            alt={`Enlarged ${p.title}`}
          />
        </button>
      )}
      <section className="container section">
        <SectionHeader title="Made to pair well" />
        <ProductGrid items={related} />
      </section>
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-3 border-t bg-white p-3 md:hidden">
        <div>
          <b className="block text-sm">{p.title}</b>
          <Price p={p} />
        </div>
        <button
          onClick={() => add(p, 1, color, size)}
          disabled={!p.stock}
          className="btn-primary ml-auto"
        >
          Add to Cart
        </button>
      </div>
    </main>
  );
}
