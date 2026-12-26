import { useCallback, useEffect, useState } from "react";
import { getOrderById } from "../api/OrderApi";
import { errorText } from "../api/errorText";

export default function useDetailedOrder(orderId) {
  const [state, setState] = useState({ order: null, loading: true, error: "" });
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    setState({ order: null, loading: true, error: "" });

    getOrderById(orderId)
      .then(({ data }) => {
        if (active) setState({ order: data, loading: false, error: "" });
      })
      .catch((e) => {
        if (active)
          setState({ order: null, loading: false, error: errorText(e) });
      });

    return () => {
      active = false;
    };
  }, [orderId, reloadKey]);

  const retry = useCallback(() => setReloadKey((k) => k + 1), []);

  // Replaces order.orderStatus with the fresh object returned by the API
  const setOrderStatus = useCallback(
    (next) =>
      setState((s) =>
        s.order
          ? {
              ...s,
              order: {
                ...s.order,
                orderStatus: { ...s.order.orderStatus, ...next },
              },
            }
          : s,
      ),
    [],
  );

  return { ...state, retry, setOrderStatus };
}
