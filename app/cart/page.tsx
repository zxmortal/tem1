"use client";
import Image from "next/image";
import Link from "next/link";
import { Trash2, Gift } from "lucide-react";
import { useStore } from "@/lib/store";
import { Quantity, Empty, ProductCard } from "@/components/ui";
import { products } from "@/lib/data";
export default function Cart() {
  const { cart, remove, qty, add } = useStore();
  if (!cart.length)
    return (
      <main className="container py-16">
        <Empty
          title="Your fragrance cart is empty"
          text="Choose a candle, diffuser, spray, or gift set to begin."
        />
      </main>
    );
  const sub = cart.reduce((a, i) => a + i.product.price * i.qty, 0),
    shipping = 99;
  const hasDiffuser = cart.some(
    (i) => i.product.productType === "Reed Diffuser",
  );
  const addOns = products
    .filter((p) =>
      hasDiffuser
        ? p.productType === "Refill"
        : [
            "Brass Wick Trimmer",
            "Cotton Gift Bag",
            "Wax Melt Sample Box",
          ].includes(p.title),
    )
    .slice(0, 3);
  return (
    <main className="container py-10">
      <p className="eyebrow">Your scent edit</p>
      <h1 className="mt-2 font-serif text-5xl">Shopping cart</h1>
      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_380px]">
        <div>
          <div className="space-y-4">
            {cart.map((i) => (
              <article
                className="grid grid-cols-[100px_1fr] gap-4 rounded-2xl border p-3"
                key={`${i.product.id}-${i.color}-${i.size}`}
              >
                <div className="relative aspect-square overflow-hidden rounded-xl">
                  <Image
                    fill
                    className="object-cover"
                    src={i.product.images[0]}
                    alt={i.product.title}
                  />
                </div>
                <div>
                  <div className="flex justify-between">
                    <div>
                      <Link
                        className="font-semibold"
                        href={`/products/${i.product.slug}`}
                      >
                        {i.product.title}
                      </Link>
                      <p className="text-xs text-stone-500">
                        {i.product.scentFamily} · {i.size || i.product.size}
                      </p>
                    </div>
                    <button
                      onClick={() => remove(i.product.id)}
                      aria-label={`Remove ${i.product.title}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="mt-5 flex items-center justify-between">
                    <Quantity
                      value={i.qty}
                      onChange={(n) => qty(i.product.id, n)}
                    />
                    <b>₹{(i.product.price * i.qty).toLocaleString("en-IN")}</b>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <section className="mt-8 rounded-2xl bg-cream p-5">
            <div className="flex gap-3">
              <Gift className="text-brand" />
              <div>
                <b>Add gift-ready packaging</b>
                <p className="mt-1 text-sm text-stone-600">
                  UI placeholder for tissue, gift bag, and a personal note.
                </p>
              </div>
            </div>
            <label className="mt-4 flex gap-2 text-sm">
              <input type="checkbox" /> This order is a gift
            </label>
          </section>
          <section className="mt-10">
            <h2 className="font-serif text-3xl">A thoughtful extra</h2>
            <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {addOns.map((p) => (
                <div key={p.id}>
                  <ProductCard p={p} />
                  <button
                    onClick={() => add(p)}
                    className="btn-secondary mt-3 w-full"
                  >
                    Add extra
                  </button>
                </div>
              ))}
            </div>
          </section>
          {hasDiffuser && (
            <div className="mt-8 rounded-2xl border p-5">
              <b>Want repeat delivery?</b>
              <p className="mt-1 text-sm text-stone-600">
                Subscription setup placeholder. Connect a payment provider
                before enabling recurring orders.
              </p>
            </div>
          )}
        </div>
        <aside className="h-fit rounded-3xl bg-cream p-6">
          <h2 className="font-serif text-2xl">Order summary</h2>
          <div className="mt-6 space-y-3 text-sm">
            <p className="flex justify-between">
              <span>Subtotal</span>
              <b>₹{sub.toLocaleString("en-IN")}</b>
            </p>
            <p className="flex justify-between">
              <span>Shipping</span>
              <b>{shipping ? `₹${shipping}` : "Free"}</b>
            </p>
            <p className="flex justify-between">
              <span>Tax</span>
              <span>Calculated at checkout</span>
            </p>
            <p className="flex justify-between border-t pt-4 text-lg">
              <b>Total</b>
              <b>₹{(sub + shipping).toLocaleString("en-IN")}</b>
            </p>
          </div>
          <Link className="btn-primary mt-6 w-full" href="/checkout">
            Checkout
          </Link>
          <Link
            className="mt-4 block text-center text-sm underline"
            href="/shop"
          >
            Continue shopping
          </Link>
        </aside>
      </div>
    </main>
  );
}
