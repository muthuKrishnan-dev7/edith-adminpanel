import { IconPrinter } from "@tabler/icons-react";
import { Badge } from "../main/OrderUi.jsx";
import StatusControl from "./StatusControl.jsx";
import WhatsappControl from "./WhatsappControl.jsx";
import useOrderStatus from "../../hooks/useOrderStatus.js";

export default function OrderHeader({ order, store, onStatusUpdated }) {
  const { orderStatus: status, orderPayment: pay } = order;
  const { changeStatus, clearError, updating, error } = useOrderStatus(
    order.id,
    onStatusUpdated,
  );

  return (
    <header className="mt-4 flex flex-wrap items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <div>
        <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
          Order
        </p>
        <h1 className="text-xl font-bold tracking-tight text-slate-900">
          {order.orderNumber}
        </h1>
        <p className="mt-0.5 text-xs text-slate-500">
          Placed on{" "}
          {new Date(order.createdAt).toLocaleString("en-IN", {
            dateStyle: "medium",
            timeStyle: "short",
          })}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <StatusControl
          badge={<Badge value={status.orderStatus} />}
          current={status.orderStatus}
          options={status.nextStatuses}
          onConfirm={changeStatus}
          onOpen={clearError}
          busy={updating}
          error={error}
        />

        <Badge value={pay.paymentStatus} prefix="Payment: " />

        <WhatsappControl
          order={order}
          // storeName={storeName}
          onUpdated={onStatusUpdated}
        />

        <button
          type="button"
          onClick={() => window.print()}
          disabled={!store}
          title={store ? "Print shipping slip" : "Store details not loaded"}
          className="inline-flex h-8 items-center gap-1.5 rounded-full bg-slate-900 px-3.5 text-xs font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <IconPrinter size={15} />
          Print slip
        </button>
      </div>
    </header>
  );
}
