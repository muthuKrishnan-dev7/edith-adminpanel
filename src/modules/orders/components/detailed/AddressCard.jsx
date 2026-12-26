import { IconMapPin } from "@tabler/icons-react";
import SectionCard from "./SectionCard.jsx";

export default function AddressCard({ address }) {
  const lines = [
    address.addressLine1,
    address.addressLine2,
    [address.city, address.district].filter(Boolean).join(", "),
    [address.state, address.pincode].filter(Boolean).join(" - "),
    address.country,
  ].filter(Boolean);

  return (
    <SectionCard
      title="Delivery address"
      icon={IconMapPin}
      action={
        address.label && (
          <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-slate-600">
            {address.label}
          </span>
        )
      }
    >
      <address className="space-y-0.5 text-sm not-italic leading-6 text-slate-600">
        {lines.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </address>
    </SectionCard>
  );
}
