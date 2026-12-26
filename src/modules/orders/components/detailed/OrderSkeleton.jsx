const Block = ({ className }) => (
  <div className={`animate-pulse rounded-2xl bg-slate-200/70 ${className}`} />
);

export default function OrderSkeleton() {
  return (
    <div aria-busy="true" aria-live="polite">
      <Block className="mt-4 h-24" />
      <div className="mt-5 grid gap-4 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <Block className="h-48" />
          <Block className="h-64" />
        </div>
        <div className="space-y-4">
          <Block className="h-40" />
          <Block className="h-40" />
        </div>
      </div>
    </div>
  );
}
