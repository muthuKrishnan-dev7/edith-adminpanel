import { useCallback, useEffect, useRef, useState } from "react";
import { getAllOrders, getOrderById } from "../api/OrderApi";

const errorText = (e) => e?.response?.data?.message ?? "Something went wrong";

export function useOrders() {
  const [orders, setOrders] = useState([]);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const latest = useRef(0); // old response ah ignore panna

  const load = useCallback(async (lastId) => {
    const requestId = ++latest.current;
    setLoading(true);
    setError("");

    try {
      const { data } = await getAllOrders(lastId);
      if (requestId !== latest.current) return;
      setOrders((prev) => (lastId ? [...prev, ...data.orders] : data.orders));
      setHasMore(data.hasMore);
    } catch (e) {
      if (requestId === latest.current) setError(errorText(e));
    } finally {
      if (requestId === latest.current) setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const loadMore = () => {
    if (!loading && orders.length) load(orders[orders.length - 1].id);
  };

  return { orders, hasMore, loading, error, loadMore, refresh: () => load() };
}

export function useOrder(orderId) {
  const [state, setState] = useState({ order: null, loading: true, error: "" });

  useEffect(() => {
    let active = true;
    setState({ order: null, loading: true, error: "" });

    getOrderById(orderId)
      .then(
        ({ data }) =>
          active && setState({ order: data, loading: false, error: "" }),
      )
      .catch(
        (e) =>
          active &&
          setState({ order: null, loading: false, error: errorText(e) }),
      );

    return () => {
      active = false;
    };
  }, [orderId]);

  return state;
}
