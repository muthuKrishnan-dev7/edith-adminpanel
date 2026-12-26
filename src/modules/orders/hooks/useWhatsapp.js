import { useCallback, useState } from "react";
import { updateWhatsappStatus } from "../api/OrderApi";
import { errorText } from "../api/errorText";

const inr = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount ?? 0);

// wa.me needs digits only, with country code. 10-digit numbers get India's 91.
const toWhatsappNumber = (phone) => {
  const digits = String(phone ?? "").replace(/\D/g, "");
  if (digits.length === 10) return `91${digits}`;
  return digits.length >= 11 ? digits : "";
};

export default function useWhatsapp(order, storeName, onUpdated) {
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const { address, items = [], orderPayment: pay, orderStatus: status } = order;
  const rawPhone = address?.phone || address?.alternatePhone;
  const number = toWhatsappNumber(rawPhone);

  const buildMessage = useCallback(() => {
    const itemLines = items
      .map((item) => {
        const meta = [item.productSize, item.productColor]
          .filter(Boolean)
          .join(", ");
        return `• ${item.productName}${meta ? ` (${meta})` : ""} × ${item.quantity} – ${inr(item.lineTotal)}`;
      })
      .join("\n");

    const addressLine = [
      address?.addressLine1,
      address?.addressLine2,
      address?.city,
      address?.district,
      address?.state,
    ]
      .filter(Boolean)
      .join(", ");

    return [
      `Hello ${order.customerName},`,
      "",
      `Thank you for shopping with ${storeName || "us"}! 🛍️`,
      `Your order *${order.orderNumber}* is *${status.orderStatus}*.`,
      "",
      "*Order details*",
      itemLines,
      "",
      Number(pay.discount) > 0 ? `Discount: -${inr(pay.discount)}` : null,
      `*Total: ${inr(pay.total)}* (${pay.paymentStatus})`,
      "",
      "*Delivery address*",
      `${addressLine} - ${address?.pincode ?? ""}`,
      "",
      `– ${storeName || "Team"}`,
    ]
      .filter((line) => line !== null)
      .join("\n");
  }, [order, items, address, pay, status, storeName]);

  const sendWhatsapp = useCallback(
    async (message) => {
      setError("");

      if (!number) {
        setError("Customer phone number is missing or invalid.");
        return false;
      }

      // Must open synchronously inside the click, before any await
      const url = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
      const tab = window.open(url, "_blank");
      if (!tab) {
        setError("Popup blocked. Please allow popups and try again.");
        return false;
      }
      tab.opener = null;

      setSending(true);
      try {
        const { data } = await updateWhatsappStatus(order.id, "SENT");
        onUpdated(data);
        return true;
      } catch (e) {
        setError(errorText(e));
        return false;
      } finally {
        setSending(false);
      }
    },
    [number, order.id, onUpdated],
  );

  const clearError = useCallback(() => setError(""), []);

  return {
    buildMessage,
    sendWhatsapp,
    clearError,
    sending,
    error,
    phone: rawPhone,
    hasPhone: Boolean(number),
  };
}
