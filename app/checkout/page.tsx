"use client";
import { useState } from "react";
import Image from "next/image";
import { Lock, Gift } from "lucide-react";
import { useStore } from "@/lib/store";
import { Empty } from "@/components/ui";
import { PaymentBadges } from "@/components/payment-badges";
export default function Checkout() {
  const { cart } = useStore();
  const [errors, setErrors] = useState(false),
    [gift, setGift] = useState(false);
  if (!cart.length)
    return (
      <main className="container py-16">
        <Empty title="Your checkout is empty" />
      </main>
    );
  const sub = cart.reduce((a, i) => a + i.product.price * i.qty, 0);
  return (
    <main className="container py-10">
      <h1 className="font-serif text-5xl">Checkout</h1>
      <p className="mt-2 flex items-center gap-2 text-sm text-stone-500">
        <Lock className="h-4 w-4" />
        Secure checkout template—no payment will be processed
      </p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setErrors(true);
        }}
        className="mt-8 grid gap-10 lg:grid-cols-[1fr_420px]"
      >
        <div className="space-y-8">
          <fieldset>
            <legend className="font-serif text-2xl">Contact information</legend>
            <label className="mt-4 block text-sm">
              Email address *
              <input required type="email" className="field mt-2" />
            </label>
          </fieldset>
          <fieldset>
            <legend className="font-serif text-2xl">Shipping address</legend>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {[
                "First name",
                "Last name",
                "Address",
                "Apartment / suite",
                "City",
                "State",
                "Postal code",
                "Phone",
              ].map((x, i) => (
                <label
                  className={`text-sm ${i === 2 ? "sm:col-span-2" : ""}`}
                  key={x}
                >
                  {x}
                  {i !== 3 && " *"}
                  <input required={i !== 3} className="field mt-2" />
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset className="rounded-2xl bg-cream p-5">
            <legend className="flex items-center gap-2 font-serif text-2xl">
              <Gift />
              Gifting
            </legend>
            <label className="mt-4 flex gap-2 text-sm">
              <input
                type="checkbox"
                checked={gift}
                onChange={(e) => setGift(e.target.checked)}
              />{" "}
              This is a gift
            </label>
            {gift && (
              <label className="mt-4 block text-sm">
                Gift note
                <textarea
                  className="field mt-2"
                  rows={3}
                  placeholder="A short note for the recipient"
                />
              </label>
            )}
            <label className="mt-4 block text-sm">
              Delivery instructions
              <textarea
                className="field mt-2"
                rows={2}
                placeholder="Optional safe-place instructions"
              />
            </label>
          </fieldset>
          <fieldset>
            <legend className="font-serif text-2xl">Delivery method</legend>
            <label className="mt-4 flex justify-between rounded-2xl border-2 border-brand p-4">
              <span>
                <input defaultChecked type="radio" name="delivery" /> Standard
                delivery
                <small className="block pl-5 text-stone-500">
                  3–6 business days
                </small>
              </span>
              <b>₹99</b>
            </label>
          </fieldset>
          <fieldset>
            <legend className="font-serif text-2xl">Payment method</legend>
            <div className="mt-4 rounded-2xl border bg-cream p-5">
              <b>Payment integration placeholder</b>
              <p className="my-3 text-sm text-stone-500">
                Connect a secure payment provider before launch. Raw card
                details are not collected here.
              </p>
              <PaymentBadges />
            </div>
          </fieldset>
          {errors && (
            <p
              role="alert"
              className="rounded-xl bg-red-50 p-4 text-sm text-red-700"
            >
              Complete all required fields before reviewing the order.
            </p>
          )}
          <button className="btn-primary w-full">Review order (demo)</button>
        </div>
        <aside className="order-first h-fit rounded-3xl bg-cream p-6 lg:order-last">
          <h2 className="font-serif text-2xl">Order summary</h2>
          {cart.map((i) => (
            <div key={i.product.id} className="mt-4 flex gap-3">
              <div className="relative h-16 w-16 overflow-hidden rounded-xl">
                <Image
                  fill
                  className="object-cover"
                  src={i.product.images[0]}
                  alt=""
                />
              </div>
              <div className="flex-1">
                <b className="text-sm">{i.product.title}</b>
                <p className="text-xs text-stone-500">
                  {i.product.scentFamily} · Qty {i.qty}
                </p>
              </div>
              <b className="text-sm">
                ₹{(i.qty * i.product.price).toLocaleString("en-IN")}
              </b>
            </div>
          ))}
          <div className="mt-6 flex justify-between border-t pt-4 text-lg">
            <b>Total</b>
            <b>₹{(sub + 99).toLocaleString("en-IN")}</b>
          </div>
        </aside>
      </form>
    </main>
  );
}
