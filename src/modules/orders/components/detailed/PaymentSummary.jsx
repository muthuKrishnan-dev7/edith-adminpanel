import { IconCreditCard } from "@tabler/icons-react";
import { money } from "../main/OrderUi.jsx";
import SectionCard from "./SectionCard.jsx";
import InfoRow from "./InfoRow.jsx";

export default function PaymentSummary({ payment }) {
  const hasDiscount = Number(payment.discount) > 0;

  return (
    <SectionCard title="Payment" icon={IconCreditCard}>
      <InfoRow label="Method" value={payment.paymentMethod} />
      <InfoRow label="Transaction ID" value={payment.transactionId} />

      <hr className="my-2 border-dashed border-slate-200" />

      <InfoRow label="Subtotal" value={money(payment.subtotal)} />
      {hasDiscount && (
        <InfoRow
          label="Discount"
          value={`- ${money(payment.discount)}`}
          valueClass="font-medium text-emerald-600"
        />
      )}
      <InfoRow
        label="Shipping"
        value={
          Number(payment.shippingCharge) > 0
            ? money(payment.shippingCharge)
            : "Free"
        }
      />
      <InfoRow label="Tax" value={money(payment.taxAmount)} />

      <div className="mt-3 flex items-center justify-between rounded-xl bg-slate-900 px-4 py-3 text-white">
        <span className="text-sm font-medium">Total paid</span>
        <span className="text-lg font-bold">{money(payment.total)}</span>
      </div>
    </SectionCard>
  );
}
