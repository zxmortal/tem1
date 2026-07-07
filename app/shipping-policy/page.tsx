import { LegalPage } from "@/components/legal-page";
const items = [
  [
    "Processing time",
    "Orders are prepared within Your Processing Time. Seasonal launches and gifting periods may require additional time.",
  ],
  [
    "Shipping areas and rates",
    "Publish supported regions, delivery rates, and exclusions before launch.",
  ],
  [
    "Delivery estimates",
    "Delivery windows are estimates. Carrier, weather, customs, and address issues can cause delays.",
  ],
  [
    "Order tracking",
    "When available, tracking details are sent to the customer’s provided email after dispatch.",
  ],
  [
    "Customer responsibilities",
    "Customers must provide a complete address and monitor tracking. Publish the process for returned or refused parcels.",
  ],
  [
    "Damage, loss, and support",
    <p key="support">
      Contact{" "}
      <a href="mailto:your@email.com" className="underline">
        your@email.com
      </a>{" "}
      with the order number. Dispatch location: Your Business Address.
    </p>,
  ],
];
export default function Page() {
  return (
    <LegalPage
      title="Shipping Policy"
      sections={items.map(([h, b]) => [
        h,
        typeof b === "string" ? <p key={h as string}>{b}</p> : b,
      ])}
    />
  );
}
