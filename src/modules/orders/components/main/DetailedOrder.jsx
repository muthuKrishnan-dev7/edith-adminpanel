import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { IconAlertCircle, IconArrowLeft } from "@tabler/icons-react";
import useDetailedOrder from "../../hooks/useDetailedOrder.js";
import OrderHeader from "../detailed/OrderHeader.jsx";
import OrderItems from "../detailed/OrderItems.jsx";
import PaymentSummary from "../detailed/PaymentSummary.jsx";
import CustomerCard from "../detailed/CustomerCard.jsx";
import AddressCard from "../detailed/AddressCard.jsx";
import OrderSkeleton from "../detailed/OrderSkeleton.jsx";
import useStoreDetails from "../../hooks/useStoreDetails.js";
import ShippingSlip from "../main/ShippingSlip.jsx";

const SIZES = {
  "Sticker 100×150": { w: 100, h: 150 },
  "Sticker 75×100": { w: 75, h: 100 },
  A6: { w: 105, h: 148 },
  A5: { w: 148, h: 210 },
  A4: { w: 210, h: 297 },
};

export default function DetailedOrder() {
  const { store } = useStoreDetails();
  const { orderId } = useParams();
  const navigate = useNavigate();
  const { order, loading, error, retry, setOrderStatus } =
    useDetailedOrder(orderId);

  const [sizeName, setSizeName] = useState("Sticker 100×150");

  return (
    <div className="mx-auto w-full max-w-6xl">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-medium text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
      >
        <IconArrowLeft size={15} /> Back to orders
      </button>

      {loading && <OrderSkeleton />}

      {!loading && (error || !order) && (
        <div className="mt-6 flex flex-col items-center rounded-xl border border-red-100 bg-red-50 px-4 py-12 text-center">
          <IconAlertCircle size={28} className="text-red-500" />
          <p className="mt-2 text-sm font-medium text-red-700">
            {error || "Order not found"}
          </p>
          <button
            type="button"
            onClick={retry}
            className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-red-700"
          >
            Try again
          </button>
        </div>
      )}

      {!loading && order && (
        <>
          <OrderHeader
            order={order}
            store={store}
            onStatusUpdated={setOrderStatus}
          />
          <select
            value={sizeName}
            onChange={(e) => setSizeName(e.target.value)}
            className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm"
          >
            {Object.keys(SIZES).map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>

          <ShippingSlip order={order} store={store} size={SIZES[sizeName]} />

          <div className="mt-5 grid gap-4 lg:grid-cols-3">
            <div className="space-y-4 lg:col-span-2">
              <OrderItems items={order.items} />
              <PaymentSummary payment={order.orderPayment} />
            </div>

            <div className="space-y-4">
              <CustomerCard
                name={order.customerName}
                address={order.address}
                note={order.orderStatus.customerNote}
              />
              <AddressCard address={order.address} />
            </div>
          </div>
        </>
      )}
    </div>
  );
}
