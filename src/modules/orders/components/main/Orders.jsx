import { useState } from "react";
import { Link } from "react-router-dom";
import {
  IconChevronDown,
  IconRefresh,
  IconSearch,
  IconTruck,
  IconX,
} from "@tabler/icons-react";
import Skeleton from "../../../../components/Skeleton.jsx";
import PageHeader from "../../../../components/PageHeader.jsx";
import { useOrders } from "../../hooks/useOrders.js";
import { Badge, key, money } from "../main/OrderUi.jsx";

const EMPTY = { number: "", customer: "", status: "", payment: "" };
const ORDER_STATUSES = [
  "placed",
  "confirmed",
  "packed",
  "shipped",
  "delivered",
  "cancelled",
  "failed",
];
const PAYMENT_STATUSES = [
  "paid",
  "pending",
  "failed",
  "cancelled",
  "refunded",
  "partially refunded",
];
const INPUT =
  "h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-100";

export default function Orders() {
  const { orders, hasMore, loading, error, loadMore, refresh } = useOrders();
  const [filters, setFilters] = useState(EMPTY);

  const setFilter = (name) => (e) =>
    setFilters((f) => ({ ...f, [name]: e.target.value }));
  const has = (text, search) =>
    (text ?? "").toLowerCase().includes(search.toLowerCase());

  const filtered = orders.filter(
    (o) =>
      has(o.orderNumber, filters.number) &&
      has(o.customerName, filters.customer) &&
      (!filters.status || key(o.orderStatus.orderStatus) === filters.status) &&
      (!filters.payment ||
        key(o.orderPayment.paymentStatus) === filters.payment),
  );

  return (
    <div className="w-full">
      <PageHeader
        head="Orders Management"
        subhead="Track and manage all customer orders"
        icon={<IconTruck size={24} stroke={2} />}
        onRefresh={refresh}
        loading={loading}
      />

      {/* Filters */}
      <section className="mt-5 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
          <input
            className={INPUT}
            placeholder="Order number"
            value={filters.number}
            onChange={setFilter("number")}
          />
          <input
            className={INPUT}
            placeholder="Customer name"
            value={filters.customer}
            onChange={setFilter("customer")}
          />
          <Select
            value={filters.status}
            onChange={setFilter("status")}
            all="All statuses"
            options={ORDER_STATUSES}
          />
          <Select
            value={filters.payment}
            onChange={setFilter("payment")}
            all="All payments"
            options={PAYMENT_STATUSES}
          />
        </div>

        {Object.values(filters).some(Boolean) && (
          <button
            type="button"
            onClick={() => setFilters(EMPTY)}
            className="ml-auto mt-3 flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-800"
          >
            <IconX size={14} /> Clear filters
          </button>
        )}
      </section>

      {error && (
        <p className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-xs text-red-700">
          {error}
        </p>
      )}

      <section className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 px-4 py-4">
          <p className="text-xs text-slate-500">
            Showing {filtered.length} of {orders.length} loaded orders
          </p>
          <button
            type="button"
            onClick={refresh}
            disabled={loading}
            className="flex items-center gap-1.5 text-xs font-medium text-slate-600 disabled:opacity-50"
          >
            <IconRefresh size={15} className={loading ? "animate-spin" : ""} />{" "}
            Refresh
          </button>
        </div>

        {/* Desktop */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full min-w-[850px] text-xs">
            <thead className="bg-slate-50 text-left text-[10px] uppercase tracking-wider text-slate-500">
              <tr>
                {[
                  "Order No",
                  "Customer",
                  "Total",
                  "Order Status",
                  "Payment",
                  "WhatsApp",
                  "",
                ].map((h) => (
                  <th key={h} className="px-5 py-3 font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((o) => (
                <tr
                  key={o.id}
                  className="border-t border-slate-100 hover:bg-slate-50/60"
                >
                  <td className="px-5 py-4 font-semibold text-slate-800">
                    {o.orderNumber}
                  </td>
                  <td className="px-5 py-4 text-slate-700">{o.customerName}</td>
                  <td className="px-5 py-4 font-semibold">
                    {money(o.orderPayment.total)}
                  </td>
                  <td className="px-5 py-4">
                    <Badge value={o.orderStatus.orderStatus} />
                  </td>
                  <td className="px-5 py-4">
                    <Badge value={o.orderPayment.paymentStatus} />
                  </td>
                  <td className="px-5 py-4">
                    <Badge value={o.orderStatus.whatsappStatus} />
                  </td>
                  <td className="px-5 py-4 text-right">
                    <ViewLink id={o.id} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile */}
        <div className="divide-y divide-slate-100 md:hidden">
          {filtered.map((o) => (
            <div key={o.id} className="p-4">
              <div className="flex justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-slate-800">
                    {o.orderNumber}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {o.customerName}
                  </p>
                </div>
                <p className="text-sm font-bold">
                  {money(o.orderPayment.total)}
                </p>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <Badge value={o.orderStatus.orderStatus} />
                <Badge value={o.orderPayment.paymentStatus} />
                <Badge value={o.orderStatus.whatsappStatus} />
                <span className="ml-auto">
                  <ViewLink id={o.id} />
                </span>
              </div>
            </div>
          ))}
        </div>

        {!loading && !error && filtered.length === 0 && (
          <div className="flex flex-col items-center py-14 text-slate-400">
            <IconSearch size={22} />
            <p className="mt-2 text-sm">No orders found</p>
          </div>
        )}

        {loading && <Skeleton rows={orders.length ? 2 : 7} />}

        {hasMore && !loading && (
          <div className="border-t border-slate-100 p-4">
            <button
              type="button"
              onClick={loadMore}
              className="mx-auto flex h-10 w-full max-w-xs items-center justify-center gap-2 rounded-lg border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50"
            >
              Show More <IconChevronDown size={16} />
            </button>
          </div>
        )}
      </section>
    </div>
  );
}

function Select({ value, onChange, all, options }) {
  return (
    <select className={`${INPUT} capitalize`} value={value} onChange={onChange}>
      <option value="">{all}</option>
      {options.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
  );
}

function ViewLink({ id }) {
  return (
    <Link
      to={String(id)}
      className="inline-flex h-8 items-center rounded-lg border border-orange-200 bg-orange-50 px-4 text-xs font-medium text-orange-600 hover:bg-orange-100"
    >
      View
    </Link>
  );
}
