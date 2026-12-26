import { useState } from "react";
import Modal from "./Modal.jsx";
import StatusDropdown from "./StatusDropdown.jsx";

const toLabel = (value) =>
  value.charAt(0).toUpperCase() +
  value.slice(1).toLowerCase().replace(/_/g, " ");

export default function StatusControl({
  badge,
  current,
  options = [],
  onConfirm,
  onOpen,
  busy,
  error,
}) {
  const [pending, setPending] = useState(null);

  // Never offer the value that is already set
  const choices = options
    .filter((o) => o.toLowerCase() !== String(current).toLowerCase())
    .map((value) => ({ value, label: toLabel(value) }));

  const isCancel = pending === "CANCELLED";

  const handleSelect = (value) => {
    onOpen?.();
    setPending(value);
  };

  const handleClose = () => !busy && setPending(null);

  const handleOk = async () => {
    const ok = await onConfirm(pending);
    if (ok) setPending(null);
  };

  return (
    <>
      <StatusDropdown
        badge={badge}
        options={choices}
        onSelect={handleSelect}
        ariaLabel="Change order status"
      />

      <Modal
        open={Boolean(pending)}
        onClose={handleClose}
        title="Change order status"
        footer={
          <>
            <button
              type="button"
              onClick={handleClose}
              disabled={busy}
              className="h-10 rounded-lg border border-slate-300 px-4 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
            >
              {isCancel ? "Back" : "Cancel"}
            </button>
            <button
              type="button"
              onClick={handleOk}
              disabled={busy}
              className={`h-10 rounded-lg px-5 text-sm font-semibold text-white transition disabled:opacity-60 ${
                isCancel
                  ? "bg-red-600 hover:bg-red-700"
                  : "bg-slate-900 hover:bg-slate-800"
              }`}
            >
              {busy ? "Saving…" : isCancel ? "Yes, cancel order" : "OK"}
            </button>
          </>
        }
      >
        <p className="text-sm leading-6 text-slate-600">
          Change order status from{" "}
          <span className="font-semibold text-slate-900">{current}</span> to{" "}
          <span className="font-semibold text-slate-900">
            {pending ? toLabel(pending) : ""}
          </span>
          ?
        </p>

        {isCancel && (
          <p className="mt-3 rounded-lg bg-red-50 p-3 text-xs text-red-700">
            Cancelling this order cannot be undone.
          </p>
        )}

        {error && <p className="mt-3 text-xs text-red-600">{error}</p>}
      </Modal>
    </>
  );
}
