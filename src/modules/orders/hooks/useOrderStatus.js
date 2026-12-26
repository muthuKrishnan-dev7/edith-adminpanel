import { useCallback, useState } from "react";
import { updateOrderStatus } from "../api/OrderApi";
import { errorText } from "../api/errorText";

export default function useOrderStatus(orderId, onUpdated) {
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState("");

  const changeStatus = useCallback(
    async (status) => {
      if (status === "CANCELLED" && !window.confirm("Cancel this order?"))
        return false;

      setUpdating(true);
      setError("");
      try {
        const { data } = await updateOrderStatus(orderId, status);
        onUpdated(data);
        return true;
      } catch (e) {
        setError(errorText(e));
        return false;
      } finally {
        setUpdating(false);
      }
    },
    [orderId, onUpdated],
  );

  return { changeStatus, updating, error };
}
