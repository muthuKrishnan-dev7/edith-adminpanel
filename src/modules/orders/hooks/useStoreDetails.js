import { useEffect, useState } from "react";
import { getStoreDetails } from "../api/OrderApi";
import { errorText } from "../api/errorText";

let cache = null; // hook ku veliya

const loadStore = () =>
  (cache ??= getStoreDetails()
    .then((r) => r.data)
    .catch((e) => {
      cache = null;
      throw e;
    }));

export const clearStoreCache = () => {
  cache = null;
};

export default function useStoreDetails() {
  const [state, setState] = useState({ store: null, loading: true, error: "" });

  useEffect(() => {
    let active = true;

    loadStore()
      .then((store) => active && setState({ store, loading: false, error: "" }))
      .catch(
        (e) =>
          active &&
          setState({ store: null, loading: false, error: errorText(e) }),
      );

    return () => {
      active = false;
    };
  }, []);

  return state;
}
