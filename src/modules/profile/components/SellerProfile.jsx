import {
  IconCheck,
  IconCircleCheck,
  IconCircleX,
  IconEdit,
  IconRefresh,
  IconX,
} from "@tabler/icons-react";
import useSellerProfile from "../hooks/useSellerProfile";


const inputClass =
  "h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-100 disabled:bg-slate-50 disabled:text-slate-500";

const formatDate = (value) =>
  value
    ? new Date(value).toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "—";

export default function SellerProfile() {
  const {
    profile,
    name,
    loading,
    loadError,
    canEdit,
    isEditing,
    saving,
    hasChanges,
    error,
    success,
    handleNameChange,
    startEdit,
    clearChanges,
    submit,
    retry,
  } = useSellerProfile();

  // First load mattum spinner
  if (loading) {
    return (
      <section className="flex min-h-40 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-400">
        <IconRefresh size={22} className="animate-spin" />
      </section>
    );
  }

  // Load fail aanalum form eppavum kaattum
  return (
    <form
      onSubmit={submit}
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
    >
      {/* Header */}
      <div className="mb-5 flex items-center justify-between gap-3">
        <h2 className="text-base font-semibold text-slate-900">
          Seller profile
        </h2>
        {!loadError && <VerifiedBadge verified={profile.verified} />}
      </div>

      {/* Load error + Retry */}
      {loadError && (
        <div className="mb-4 flex items-center justify-between gap-3 rounded-lg border border-red-100 bg-red-50 px-3 py-2">
          <p className="text-sm text-red-600">{loadError}</p>
          <button
            type="button"
            onClick={retry}
            className="shrink-0 text-sm font-semibold text-red-700 underline underline-offset-4"
          >
            Retry
          </button>
        </div>
      )}

      {/* Fields */}
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Name">
          <input
            value={name}
            onChange={handleNameChange}
            disabled={!isEditing || saving}
            maxLength={100}
            className={inputClass}
          />
        </Field>

        <Field label="Role">
          <input value={profile.role || "—"} disabled className={inputClass} />
        </Field>

        <Field label="Email">
          <input value={profile.email || "—"} disabled className={inputClass} />
        </Field>

        <Field label="Phone">
          <input value={profile.phone || "—"} disabled className={inputClass} />
        </Field>

        <Field label="Created at">
          <input
            value={formatDate(profile.createdAt)}
            disabled
            className={inputClass}
          />
        </Field>

        <Field label="Last updated">
          <input
            value={formatDate(profile.updatedAt)}
            disabled
            className={inputClass}
          />
        </Field>
      </div>

      {/* Messages */}
      {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
      {success && (
        <p className="mt-4 flex items-center gap-1.5 text-sm text-emerald-600">
          <IconCheck size={16} /> {success}
        </p>
      )}

      {/* Buttons */}
      <div className="mt-5 flex flex-wrap justify-end gap-3 border-t border-slate-100 pt-4">
        <button
          type="button"
          onClick={startEdit}
          disabled={isEditing || saving || !canEdit}
          className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
        >
          <IconEdit size={16} />
          Edit
        </button>

        <button
          type="button"
          onClick={clearChanges}
          disabled={!isEditing || saving}
          className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
        >
          <IconX size={16} />
          Clear changes
        </button>

        <button
          type="submit"
          disabled={!isEditing || !hasChanges || saving}
          className="inline-flex h-10 items-center gap-2 rounded-lg bg-slate-900 px-4 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-50"
        >
          {saving ? (
            <IconRefresh size={16} className="animate-spin" />
          ) : (
            <IconCheck size={16} />
          )}
          {saving ? "Saving..." : "Submit"}
        </button>
      </div>
    </form>
  );
}

/* ---------- Small pieces ---------- */

function Field({ label, children }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold text-slate-600">
        {label}
      </label>
      {children}
    </div>
  );
}

function VerifiedBadge({ verified }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
        verified ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-600"
      }`}
    >
      {verified ? <IconCircleCheck size={14} /> : <IconCircleX size={14} />}
      {verified ? "Verified" : "Not verified"}
    </span>
  );
}
