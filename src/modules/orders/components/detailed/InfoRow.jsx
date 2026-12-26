export default function InfoRow({ label, value, bold, valueClass = "" }) {
  return (
    <div
      className={`flex justify-between gap-4 py-1.5 text-sm ${
        bold ? "font-bold text-slate-900" : "text-slate-600"
      }`}
    >
      <span>{label}</span>
      <span className={`break-all text-right ${valueClass}`}>
        {value || "-"}
      </span>
    </div>
  );
}
