import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getProductById } from "../api/getProductApi";
import { deleteVariant, deleteProduct } from "../api/deleteProductApi";
import { editProduct } from "../api/editProductApi";

// safe number: "", ".", "abc" all become 0 instead of NaN
const toNum = (v) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
};

// round to 2 decimals without floating-point errors (1.005 -> 1.01)
const round2 = (n) => Math.round((n + Number.EPSILON) * 100) / 100;

// digits with at most 2 decimal places: "12", "12.", "12.5", "12.55"
const DECIMAL_RE = /^\d*\.?\d{0,2}$/;
const unwrap = (res) => res?.data?.data ?? res?.data ?? res;
const errorText = (err, fallback) =>
  err?.response?.data?.message || err?.message || fallback;

/* ---------- Backend response -> form state ---------- */

const mapProduct = (p) => {
  const variants = (p.variants ?? []).map((v) => {
    const price = v.price ?? "";

    const rawDiscount = v.discountPrice ?? v.discount_price;

    // show a discount only when it is above 0 and below the price
    const discountPrice =
      rawDiscount > 0 && rawDiscount < v.price ? rawDiscount : "";

    const discount =
      discountPrice !== ""
        ? round2(((v.price - discountPrice) / v.price) * 100)
        : "";

    const primary = v.images?.find((img) => img.isPrimary) ?? v.images?.[0];

    return {
      variantId: v.variantId,
      size: v.attributeValueName ?? "",
      color: v.colorName ?? "",
      hexcode: v.hexcode ?? "",
      sku: v.sku ?? "",
      image: primary?.imageUrl ?? "",
      stockQuantity: v.stockQuantity ?? "",
      price,
      discountPrice,
      discount,
      active: v.active ?? true,
    };
  });

  return {
    form: {
      description: p.description ?? "",
      featured: p.featureId ?? "",
      featureLabel: p.featureLabel ?? "",
      active: Boolean(p.active),
      variants,
    },
    info: {
      name: p.name ?? "",
      slug: p.slug ?? "",
      category: p.categoryName ?? "",
      subcategory: p.subcategoryName ?? "",
      attributeType: p.attributeName ?? "",
      gender: p.genderName ?? "",
      material: p.materialName ?? "",
    },
  };
};

/* ---------- Maathina fields mattum payload-la ---------- */

const buildPayload = (productId, current, original) => {
  const payload = { productId: Number(productId) };

  if (current.description.trim() !== original.description.trim()) {
    payload.description = current.description.trim();
  }
  if (current.active !== original.active) {
    payload.active = current.active;
  }
  if (String(current.featured) !== String(original.featured)) {
    payload.featureChanged = true;
    payload.featured =
      current.featured === "" ? null : Number(current.featured);
  }

  const changedVariants = [];
  current.variants.forEach((v) => {
    const o = original.variants.find((x) => x.variantId === v.variantId);
    if (!o) return;

    const item = { variantId: v.variantId };

    if (toNum(v.stockQuantity) !== toNum(o.stockQuantity)) {
      item.stockQuantity = toNum(v.stockQuantity);
    }

    const priceChanged =
      toNum(v.price) !== toNum(o.price) ||
      toNum(v.discountPrice) !== toNum(o.discountPrice);
    if (priceChanged) {
      item.price = round2(toNum(v.price));
      item.discountPrice =
        v.discountPrice === ""
          ? round2(toNum(v.price))
          : round2(toNum(v.discountPrice));
    }

    if (v.active !== o.active) {
      item.active = v.active;
    }

    if (Object.keys(item).length > 1) changedVariants.push(item);
  });

  if (changedVariants.length > 0) payload.variants = changedVariants;

  const hasChanges = Object.keys(payload).length > 1;
  return hasChanges ? payload : null;
};

/* ---------- Hook ---------- */

export default function useEditProductForm(productId) {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [form, setForm] = useState({
    description: "",
    featured: "",
    featureLabel: "",
    active: true,
    variants: [],
  });
  const [info, setInfo] = useState({});
  const [features] = useState([]); // TODO: getFeatures API vandha inga fill pannunga [{id, name}]

  const [isEditing, setIsEditing] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitSuccess, setSubmitSuccess] = useState("");

  const originalRef = useRef(null); // server-la irukkura original data
  const busy = submitting || deleting;

  const load = useCallback(
    async (silent = false) => {
      if (!silent) setLoading(true);
      setLoadError("");
      try {
        const product = unwrap(await getProductById(productId));
        if (!product) throw new Error("Product not found");

        const mapped = mapProduct(product);
        originalRef.current = mapped.form;
        setForm(mapped.form);
        setInfo(mapped.info);
      } catch (err) {
        setLoadError(errorText(err, "Failed to load product"));
      } finally {
        setLoading(false);
      }
    },
    [productId],
  );

  useEffect(() => {
    load();
  }, [load]);

  const hasChanges =
    originalRef.current !== null &&
    buildPayload(productId, form, originalRef.current) !== null;

  const clearMessages = () => {
    setSubmitError("");
    setSubmitSuccess("");
  };

  /* ---------- Change handlers ---------- */

  const handleChange = (e) => {
    const { name, value } = e.target;
    clearMessages();
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const toggleProductActive = () => {
    clearMessages();
    setForm((prev) => ({ ...prev, active: !prev.active }));
  };

  const toggleVariantActive = (variantId) => {
    clearMessages();
    setForm((prev) => ({
      ...prev,
      variants: prev.variants.map((v) =>
        v.variantId === variantId ? { ...v, active: !v.active } : v,
      ),
    }));
  };

  // price / discount % / discount price onnoda onnu link aagirukkum
  const handleVariantChange = (variantId, e) => {
    const { name, value } = e.target;
    clearMessages();

    let typed = value;

    if (name === "stockQuantity") {
      // whole numbers only: remove everything except digits, no leading zeros
      const digits = value.replace(/\D/g, "").slice(0, 7);
      typed = digits === "" ? "" : String(Number(digits));
    } else if (!DECIMAL_RE.test(value)) {
      return; // letters, "-", "e" or a 3rd decimal: ignore the key press
    }

    setForm((prev) => ({
      ...prev,
      variants: prev.variants.map((v) => {
        if (v.variantId !== variantId) return v;

        // the field being typed keeps exactly what the user typed ("12." stays "12.")
        const next = { ...v, [name]: typed };
        const price = toNum(next.price);

        if (name === "discount" && price > 0) {
          if (toNum(typed) > 95) next.discount = "95"; // max 95%
          const pct = toNum(next.discount);
          next.discountPrice =
            typed === "" ? "" : round2(price - (price * pct) / 100);
        } else if (name === "discountPrice" && price > 0) {
          const pct = round2(((price - toNum(typed)) / price) * 100);
          next.discount = typed === "" ? "" : Math.max(pct, 0);
        } else if (name === "price" && toNum(next.discount) > 0) {
          next.discountPrice = round2(
            price - (price * toNum(next.discount)) / 100,
          );
        }
        return next;
      }),
    }));
  };

  /* ---------- Edit / Clear / Submit ---------- */

  const startEdit = () => {
    clearMessages();
    setIsEditing(true);
  };

  const clearChanges = () => {
    clearMessages();
    if (originalRef.current) setForm(originalRef.current);
    setIsEditing(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    clearMessages();

    if (!form.description.trim()) {
      return setSubmitError("Description is required");
    }
    for (const v of form.variants) {
      const label = `${v.color} ${v.size}`;
      const price = toNum(v.price);
      const discountPrice = toNum(v.discountPrice);
      const stock = Number(v.stockQuantity);

      if (price <= 0)
        return setSubmitError(`${label}: price must be greater than 0`);
      if (discountPrice > price)
        return setSubmitError(
          `${label}: discount price cannot be greater than price`,
        );
      if (v.stockQuantity === "" || !Number.isInteger(stock) || stock < 0)
        return setSubmitError(
          `${label}: stock must be a whole number, 0 or more`,
        );
    }

    const payload = buildPayload(productId, form, originalRef.current);
    if (!payload) return setSubmitError("No changes to save");

    setSubmitting(true);
    try {
      await editProduct(payload);
      await load(true); // fresh data (loader flash aagaama)
      setIsEditing(false);
      setSubmitSuccess("Product updated successfully");
    } catch (err) {
      setSubmitError(errorText(err, "Failed to update product"));
    } finally {
      setSubmitting(false);
    }
  };

  /* ---------- Delete ---------- */

  const handleDeleteProduct = async () => {
    clearMessages();
    setDeleting(true);
    try {
      await deleteProduct(productId);
      navigate("/admin/dashboard/products");
    } catch (err) {
      setSubmitError(errorText(err, "Failed to delete product"));
      setDeleting(false);
    }
  };

  const handleDeleteVariant = async (variantId) => {
    clearMessages();
    setDeleting(true);
    try {
      await deleteVariant(productId, variantId);
      await load(true);
    } catch (err) {
      setSubmitError(errorText(err, "Failed to delete variant"));
    } finally {
      setDeleting(false);
    }
  };

  return {
    loading,
    loadError,
    form,
    info,
    features,
    isEditing,
    busy,
    submitting,
    hasChanges,
    submitError,
    submitSuccess,
    handleChange,
    toggleProductActive,
    toggleVariantActive,
    handleVariantChange,
    startEdit,
    clearChanges,
    handleSubmit,
    handleDeleteProduct,
    handleDeleteVariant,
  };
}
