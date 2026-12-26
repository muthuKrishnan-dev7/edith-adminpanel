import { useState } from "react";
import { IconBrandWhatsapp } from "@tabler/icons-react";
import { Badge } from "../main/OrderUi.jsx";
import useWhatsapp from "../../hooks/useWhatsapp.js";
import Modal from "./Modal.jsx";
import StatusDropdown from "./StatusDropdown.jsx";

export default function WhatsappControl({ order, storeName, onUpdated }) {
  const {
    buildMessage,
    sendWhatsapp,
    clearError,
    sending,
    error,
    phone,
    hasPhone,
  } = useWhatsapp(order, storeName, onUpdated);

  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");

  const whatsappStatus = order.orderStatus.whatsappStatus;
  const options = [
    {
      value: "send",
      label: whatsappStatus === "SENT" ? "Resend message" : "Send message",
      icon: IconBrandWhatsapp,
    },
  ];

  const handleSelect = () => {
    clearError();
    setMessage(buildMessage());
    setOpen(true);
  };

  const handleClose = () => !sending && setOpen(false);

  const handleSend = async () => {
    const ok = await sendWhatsapp(message);
    if (ok) setOpen(false);
  };

  return (
    <>
      <StatusDropdown
        badge={<Badge value={whatsappStatus} prefix="WhatsApp: " />}
        options={options}
        onSelect={handleSelect}
        align="right"
        ariaLabel="WhatsApp actions"
      />

      <Modal
        open={open}
        onClose={handleClose}
        title="Send via WhatsApp"
        footer={
          <>
            <button
              type="button"
              onClick={handleClose}
              disabled={sending}
              className="h-10 rounded-lg border border-slate-300 px-4 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSend}
              disabled={!hasPhone || sending || !message.trim()}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <IconBrandWhatsapp size={18} />
              {sending ? "Sending…" : "Send to WhatsApp"}
            </button>
          </>
        }
      >
        <p className="mb-2 text-xs text-slate-500">
          To:{" "}
          <span className="font-medium text-slate-800">
            {hasPhone ? phone : "No valid phone number"}
          </span>
        </p>

        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={11}
          aria-label="WhatsApp message"
          className="w-full resize-none rounded-lg border border-slate-300 p-3 text-xs leading-5 text-slate-700 outline-none focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 sm:text-sm"
        />

        {error && <p className="mt-2 text-xs text-red-600">{error}</p>}
      </Modal>
    </>
  );
}
