import { createPortal } from "react-dom";
import { money } from "../main/OrderUi.jsx";

const DEFAULT_SIZE = { w: 100, h: 140 };
const MAX_ITEMS = 4;

const Label = ({ children }) => (
  <p className="text-[8pt] font-bold uppercase tracking-widest text-black/60">
    {children}
  </p>
);

const itemText = (item) => {
  const meta = [item.productSize, item.productColor].filter(Boolean).join(", ");
  return `${item.productName}${meta ? ` (${meta})` : ""} × ${item.quantity}`;
};

export default function ShippingSlip({ order, store, size = DEFAULT_SIZE }) {
  if (!store) return null;

  const { address, items = [], orderPayment: pay } = order;
  const prepaid = pay.paymentStatus?.toLowerCase() === "paid";
  const totalQty = items.reduce((sum, item) => sum + item.quantity, 0);

  const zoom = Math.min((size.w - 6) / 100, (size.h - 6) / 140) || 1;
  const shownItems = items.slice(0, MAX_ITEMS);
  const hiddenCount = items.length - shownItems.length;

  const toLines = [
    address.addressLine1,
    address.addressLine2,
    [address.city, address.district].filter(Boolean).join(", "),
  ].filter(Boolean);

  const storeLocation = [store.city, store.district, store.state]
    .filter(Boolean)
    .join(", ");
  const storePin = store.pincode
    ? storeLocation
      ? `${storeLocation} - ${store.pincode}`
      : `PIN: ${store.pincode}`
    : storeLocation;

  const fromLines = [store.addressLine1, store.addressLine2, storePin].filter(
    Boolean,
  );

  const phones = [address.phone, address.alternatePhone].filter(Boolean);

  return createPortal(
    <div className="hidden bg-white text-black print:block">
      <style>{`@page { size: ${size.w}mm ${size.h}mm; margin: 3mm; }`}</style>

      <div
        style={{ zoom }}
        className="w-[100mm] break-inside-avoid border-2 border-black font-sans"
      >
        {/* Order row */}
        <div className="flex items-center justify-between border-b-2 border-black px-3 py-2">
          <div>
            <Label>Order</Label>
            <p className="text-[13pt] font-extrabold leading-tight">
              {order.orderNumber}
            </p>
          </div>
          <p className="text-[9pt] font-medium">
            {new Date(order.createdAt).toLocaleDateString("en-IN", {
              dateStyle: "medium",
            })}
          </p>
        </div>

        {/* Deliver to */}
        <div className="border-b-2 border-black px-3 py-2.5">
          <Label>Deliver to</Label>
          <p className="mt-0.5 text-[14pt] font-extrabold leading-tight">
            {order.customerName}
          </p>
          <div className="mt-1 text-[10pt] leading-snug">
            {toLines.map((line, i) => (
              <p key={`${i}-${line}`}>{line}</p>
            ))}
          </div>
          <p className="mt-1 text-[11pt] font-bold">
            {[address.state, address.pincode].filter(Boolean).join(" - ")}
          </p>
          {phones.length > 0 && (
            <p className="mt-1.5 text-[12pt] font-extrabold">
              Ph: {phones.join(" / ")}
            </p>
          )}
        </div>

        {/* Payment */}
        <div className="flex items-stretch border-b-2 border-black">
          <div
            className={`flex flex-1 flex-col justify-center px-3 py-2 ${
              prepaid ? "" : "bg-black text-white"
            }`}
          >
            <p className="text-[14pt] font-extrabold leading-tight">
              {prepaid ? "PREPAID" : "COD"}
            </p>
            {!prepaid && (
              <p className="text-[11pt] font-bold">
                Collect {money(pay.total)}
              </p>
            )}
          </div>
          <div className="border-l-2 border-black px-3 py-2 text-right">
            <Label>Qty</Label>
            <p className="text-[14pt] font-extrabold leading-tight">
              {totalQty}
            </p>
          </div>
        </div>

        {/* Items */}
        <div className="border-b-2 border-black px-3 py-2">
          <Label>Contents</Label>
          <ul className="mt-0.5 space-y-0.5 text-[9.5pt]">
            {shownItems.map((item) => (
              <li key={item.orderItemId}>{itemText(item)}</li>
            ))}
            {hiddenCount > 0 && (
              <li className="font-semibold">+ {hiddenCount} more item(s)</li>
            )}
          </ul>
        </div>

        {/* From / return */}
        <div className="px-3 py-2">
          <Label>From (return address)</Label>
          <p className="mt-0.5 text-[10.5pt] font-bold">{store.name}</p>
          <div className="text-[9pt] leading-snug">
            {fromLines.map((line, i) => (
              <p key={`${i}-${line}`}>{line}</p>
            ))}
          </div>
          {store.phone && (
            <p className="mt-0.5 text-[9pt] font-semibold">Ph: {store.phone}</p>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}
