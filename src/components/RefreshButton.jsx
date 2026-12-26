// import { IconRefresh } from "@tabler/icons-react";

// export default function RefreshButton() {
//   const handleRefresh = () => {
//     window.location.reload();
//   };

//   return (
//     <button
//       type="button"
//       onClick={handleRefresh}
//       className="inline-flex h-10 items-center justify-center gap-2 self-start rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-900 shadow-sm transition hover:border-slate-300 hover:bg-slate-50 sm:self-auto"
//     >
//       <IconRefresh size={16} stroke={1.8} />
//       Refresh
//     </button>
//   );
// }

import { IconRefresh } from "@tabler/icons-react";

export default function RefreshButton({ onClick, loading = false }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={loading}
      className="inline-flex h-10 items-center justify-center gap-2 self-start rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-900 shadow-sm transition hover:border-slate-300 hover:bg-slate-50 disabled:opacity-50 sm:self-auto"
    >
      <IconRefresh
        size={16}
        stroke={1.8}
        className={loading ? "animate-spin" : ""}
      />
      Refresh
    </button>
  );
}
