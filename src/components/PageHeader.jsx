import RefreshButton from "./RefreshButton";

export default function PageHeader({
  head,
  subhead,
  icon,
  onRefresh,
  loading,
}) {
  return (
    <>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-white bg-slate-900 p-4 rounded-2xl">
        <div>
          <div className="flex items-center gap-2">
            {icon}
            <h1 className="text-xl font-bold tracking-tight sm:text-2xl">
              {head}
            </h1>
          </div>

          <p className="mt-1 text-xs text-gray-200 sm:text-sm">{subhead}</p>
        </div>

        {onRefresh && <RefreshButton onClick={onRefresh} loading={loading} />}
      </div>
    </>
  );
}
