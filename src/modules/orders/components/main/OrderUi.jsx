const STYLES = {
  placed: "bg-amber-50 text-amber-700",
  pending: "bg-amber-50 text-amber-700",
  confirmed: "bg-violet-50 text-violet-700",
  packed: "bg-indigo-50 text-indigo-700",
  shipped: "bg-cyan-50 text-cyan-700",
  delivered: "bg-emerald-50 text-emerald-700",
  paid: "bg-emerald-50 text-emerald-700",
  sent: "bg-emerald-50 text-emerald-700",
  failed: "bg-red-50 text-red-700",
  cancelled: "bg-red-50 text-red-700",
};

export const money = (value) =>
  `₹${Number(value ?? 0).toLocaleString("en-IN")}`;

// "NOT_SENT" -> "not sent", "Paid" -> "paid"
export const key = (value) => (value ?? "").toLowerCase().replaceAll("_", " ");

export function Badge({ value, prefix = "" }) {
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold capitalize ${
        STYLES[key(value)] ?? "bg-slate-100 text-slate-600"
      }`}
    >
      {prefix}
      {key(value) || "-"}
    </span>
  );
}
