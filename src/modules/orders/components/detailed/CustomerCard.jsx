import { IconMail, IconPhone, IconUser } from "@tabler/icons-react";
import SectionCard from "./SectionCard.jsx";

export default function CustomerCard({ name, address, note }) {
  const phones = [address.phone, address.alternatePhone].filter(Boolean);

  return (
    <SectionCard title="Customer" icon={IconUser}>
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-900 text-sm font-bold text-white">
          {name?.charAt(0)?.toUpperCase() ?? "?"}
        </span>
        <p className="text-sm font-semibold text-slate-900">{name}</p>
      </div>

      <ul className="mt-4 space-y-2 text-xs text-slate-600">
        {address.email && (
          <li className="flex items-center gap-2">
            <IconMail size={15} className="shrink-0 text-slate-400" />
            <a
              href={`mailto:${address.email}`}
              className="break-all hover:text-slate-900"
            >
              {address.email}
            </a>
          </li>
        )}
        {phones.map((phone) => (
          <li key={phone} className="flex items-center gap-2">
            <IconPhone size={15} className="shrink-0 text-slate-400" />
            <a href={`tel:${phone}`} className="hover:text-slate-900">
              {phone}
            </a>
          </li>
        ))}
      </ul>

      {note && (
        <p className="mt-4 rounded-lg border border-amber-100 bg-amber-50 p-3 text-xs leading-5 text-amber-800">
          <span className="font-semibold">Note: </span>
          {note}
        </p>
      )}
    </SectionCard>
  );
}
