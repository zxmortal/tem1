import type { Metadata } from "next";
export const metadata: Metadata = { title: "FAQ, shipping & returns" };
export default function Help() {
  const qs = [
    [
      "When will my order arrive?",
      "Standard delivery usually takes 3–6 business days. Add your actual service levels here.",
    ],
    [
      "How much is shipping?",
      "Standard shipping is ₹99. Replace this amount with your final delivery rate before launch.",
    ],
    [
      "What is the return policy?",
      "Unused items may be returned within 14 days. Replace this with your final policy.",
    ],
    [
      "How do I track my order?",
      "Send customers a tracking link after fulfillment through your commerce platform.",
    ],
    [
      "Can I change an order?",
      "Contact support as soon as possible. Changes depend on fulfillment status.",
    ],
  ];
  return (
    <main className="container max-w-3xl py-14">
      <p className="eyebrow">Help center</p>
      <h1 className="mt-3 text-5xl font-semibold">FAQ, shipping & returns</h1>
      <div className="mt-10 border-t">
        {qs.map((q) => (
          <details className="border-b py-6" key={q[0]}>
            <summary className="cursor-pointer text-lg font-semibold">
              {q[0]}
            </summary>
            <p className="mt-3 text-stone-600">{q[1]}</p>
          </details>
        ))}
      </div>
    </main>
  );
}
