const Bone = ({ className = "" }) => (
  <div className={`animate-pulse rounded-md bg-slate-200 ${className}`} />
);

const BOX = "rounded-xl border border-slate-200 bg-white p-4 shadow-sm";
const list = (n) => Array.from({ length: n }, (_, i) => i);

function Lines({ rows }) {
  return list(rows).map((i) => (
    <div key={i} className="flex items-center justify-between gap-4 py-3">
      <div className="flex-1 space-y-2">
        <Bone className="h-3 w-2/3 max-w-48" />
        <Bone className="h-3 w-1/3 max-w-24" />
      </div>
      <Bone className="hidden h-5 w-20 rounded-full sm:block" />
      <Bone className="hidden h-5 w-20 rounded-full lg:block" />
      <Bone className="h-8 w-16" />
    </div>
  ));
}

export default function Skeleton({ variant = "table", rows = 6 }) {
  return (
    <div role="status" aria-label="Loading" className="w-full">
      {variant === "table" && (
        <div className="divide-y divide-slate-100 px-4 sm:px-5">
          <Lines rows={rows} />
        </div>
      )}

      {variant === "cards" && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list(rows).map((i) => (
            <div key={i} className={`${BOX} space-y-3`}>
              <Bone className="h-32 w-full" />
              <Bone className="h-3 w-3/4" />
              <Bone className="h-3 w-1/2" />
            </div>
          ))}
        </div>
      )}

      {variant === "detail" && (
        <div className="space-y-4">
          <Bone className="h-6 w-56 max-w-full" />
          <div className="grid gap-4 lg:grid-cols-3">
            <div className={`${BOX} lg:col-span-2`}>
              <Lines rows={4} />
            </div>
            <div className={BOX}>
              <Lines rows={3} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
