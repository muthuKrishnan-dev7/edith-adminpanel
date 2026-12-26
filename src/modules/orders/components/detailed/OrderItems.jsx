import { IconPackage, IconPhoto } from "@tabler/icons-react";
import { money } from "../main/OrderUi.jsx";
import SectionCard from "./SectionCard.jsx";

function OrderItem({ item }) {
  const meta = [item.productSize, item.productColor].filter(Boolean);

  return (
    <li className="flex gap-3 py-4 first:pt-0 last:pb-0 sm:gap-4">
      {/* Image with quantity badge */}
      <div className="relative h-16 w-16 shrink-0 sm:h-20 sm:w-20">
        <div className="h-full w-full overflow-hidden rounded-xl bg-slate-100">
          {item.productImage ? (
            <img
              src={item.productImage}
              alt={item.productName}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          ) : (
            <span className="flex h-full items-center justify-center text-slate-300">
              <IconPhoto size={24} />
            </span>
          )}
        </div>

        <span
          className="absolute -right-2 -top-2 flex h-6 min-w-6 items-center justify-center rounded-full bg-slate-900 px-1.5 text-[11px] font-bold text-white ring-2 ring-white"
          aria-label={`Quantity ${item.quantity}`}
        >
          ×{item.quantity}
        </span>
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-slate-900">
            {item.productName}
          </p>

          <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
            <span className="rounded-md bg-slate-900 px-2 py-0.5 text-[11px] font-semibold text-white">
              Qty: {item.quantity}
            </span>
            {meta.map((value) => (
              <span
                key={value}
                className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600"
              >
                {value}
              </span>
            ))}
          </div>

          {item.sku && (
            <p className="mt-1.5 text-[11px] text-slate-400">SKU: {item.sku}</p>
          )}
        </div>

        <div className="flex items-baseline justify-between gap-4 sm:flex-col sm:items-end sm:gap-0.5">
          <p className="text-xs text-slate-500">{money(item.unitPrice)} each</p>
          <p className="text-sm font-bold text-slate-900">
            {money(item.lineTotal)}
          </p>
        </div>
      </div>
    </li>
  );
}

export default function OrderItems({ items = [] }) {
  const totalQty = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <SectionCard
      title={`Items (${items.length})`}
      icon={IconPackage}
      action={
        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
          Total Qty: {totalQty}
        </span>
      }
    >
      <ul className="divide-y divide-slate-100">
        {items.map((item) => (
          <OrderItem key={item.orderItemId} item={item} />
        ))}
      </ul>
    </SectionCard>
  );
}
