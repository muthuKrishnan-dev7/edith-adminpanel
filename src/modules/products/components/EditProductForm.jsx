import { useNavigate, useParams } from "react-router-dom";
import {
  IconAlertCircle,
  IconArrowLeft,
  IconBox,
  IconCheck,
  IconEdit,
  IconRefresh,
  IconTrash,
  IconX,
} from "@tabler/icons-react";
import useEditProductForm from "../hooks/useEditProductForm";

const inputClass =
  "h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-400 focus:ring-2 focus:ring-slate-100 disabled:bg-slate-50 disabled:text-slate-500";

export default function EditProductForm() {
  const { productId } = useParams();
  const navigate = useNavigate();

  const {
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
  } = useEditProductForm(productId);

  const goBack = () => navigate("/admin/dashboard/products");
  const locked = !isEditing || busy; // edit click pannina thaan fields edit aagum

  const confirmDeleteProduct = () => {
    if (window.confirm(`Delete "${info.name}" and all its variants?`)) {
      handleDeleteProduct();
    }
  };

  const confirmDeleteVariant = (variantId) => {
    if (window.confirm("Delete this variant?")) handleDeleteVariant(variantId);
  };

  if (loading) {
    return (
      <div className="flex min-h-80 flex-col items-center justify-center gap-3 text-slate-500">
        <IconRefresh size={28} className="animate-spin" />
        <p className="text-sm">Loading product...</p>
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="flex min-h-80 flex-col items-center justify-center gap-3 text-center">
        <IconAlertCircle size={28} className="text-red-500" />
        <p className="text-sm text-red-600">{loadError}</p>
        <button
          type="button"
          onClick={goBack}
          className="text-sm font-semibold text-slate-900 underline underline-offset-4"
        >
          Back to products
        </button>
      </div>
    );
  }

  const readOnlyInfo = [
    ["Name", info.name],
    ["Slug", info.slug],
    ["Category", info.category],
    ["Subcategory", info.subcategory],
    ["Attribute type", info.attributeType],
    ["Gender", info.gender],
    ["Material", info.material],
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={goBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900"
        >
          <IconArrowLeft size={18} />
          Back to products
        </button>

        <button
          type="button"
          onClick={confirmDeleteProduct}
          disabled={busy || isEditing}
          className="inline-flex h-10 items-center gap-2 rounded-lg border border-red-200 bg-white px-4 text-sm font-medium text-red-600 hover:bg-red-50 disabled:opacity-50"
        >
          <IconTrash size={16} />
          Delete product
        </button>
      </div>

      {/* Messages */}
      {submitError && (
        <p className="rounded-xl border border-red-100 bg-red-50 px-4 py-2 text-sm text-red-600">
          {submitError}
        </p>
      )}
      {submitSuccess && (
        <p className="flex items-center gap-2 rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-2 text-sm text-emerald-700">
          <IconCheck size={16} />
          {submitSuccess}
        </p>
      )}

      {/* Product card */}
      <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-base font-semibold text-slate-900">Product</h2>

        {/* 1. Non-editable details */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {readOnlyInfo.map(([label, value]) => (
            <div key={label}>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                {label}
              </p>
              <p className="mt-0.5 text-sm text-slate-700">{value || "—"}</p>
            </div>
          ))}
        </div>

        {/* 2. Editable: feature + active */}
        <div className="grid gap-4 border-t border-slate-100 pt-5 sm:grid-cols-2">
          <Field label="Feature badge">
            <select
              name="featured"
              value={form.featured}
              onChange={handleChange}
              disabled={locked || features.length === 0}
              className={inputClass}
            >
              <option value="">
                {features.length === 0 && form.featureLabel
                  ? form.featureLabel
                  : "No feature"}
              </option>
              {features.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.name}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Product status">
            <Switch
              checked={form.active}
              onChange={toggleProductActive}
              disabled={locked}
            />
          </Field>
        </div>

        {/* 3. Description (last) */}
        <Field label="Description">
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            disabled={locked}
            rows={4}
            className={`${inputClass} h-auto py-2`}
          />
        </Field>
      </div>

      {/* Variants */}
      <div className="space-y-4">
        <h2 className="text-base font-semibold text-slate-900">
          Variants ({form.variants.length})
        </h2>

        {form.variants.map((variant) => (
          <div
            key={variant.variantId}
            className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
          >
            <div className="flex flex-col gap-4 lg:flex-row lg:items-start">
              {/* Left: small image + read-only info */}
              <div className="flex items-center gap-3 lg:w-64 lg:shrink-0">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
                  {variant.image ? (
                    <img
                      src={variant.image}
                      alt={`${variant.color} ${variant.size}`}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <IconBox size={20} className="text-slate-400" />
                  )}
                </div>

                <div className="min-w-0">
                  <p className="flex items-center gap-1.5 text-sm font-semibold text-slate-800">
                    <span
                      className="h-3 w-3 rounded-full border border-slate-300"
                      style={{ backgroundColor: variant.hexcode }}
                    />
                    {variant.color} · {variant.size}
                  </p>
                  <p className="mt-0.5 truncate font-mono text-xs text-slate-400">
                    {variant.sku}
                  </p>
                </div>
              </div>

              {/* Right: editable fields */}
              <div className="grid flex-1 gap-3 sm:grid-cols-2 xl:grid-cols-5">
                <Field label="Price (₹)">
                  <input
                    type="text"
                    min="0"
                    name="price"
                    value={variant.price}
                    onChange={(e) => handleVariantChange(variant.variantId, e)}
                    disabled={locked}
                    className={inputClass}
                  />
                </Field>

                <Field label="Discount (%)">
                  <input
                    type="text"
                    min="0"
                    max="95"
                    name="discount"
                    value={variant.discount}
                    onChange={(e) => handleVariantChange(variant.variantId, e)}
                    disabled={locked}
                    className={inputClass}
                  />
                </Field>

                <Field label="Discount price (₹)">
                  <input
                    type="text"
                    min="0"
                    name="discountPrice"
                    value={variant.discountPrice}
                    onChange={(e) => handleVariantChange(variant.variantId, e)}
                    disabled={locked}
                    className={inputClass}
                  />
                </Field>

                <Field label="Stock">
                  <input
                    type="text"
                    min="0"
                    name="stockQuantity"
                    value={variant.stockQuantity}
                    onChange={(e) => handleVariantChange(variant.variantId, e)}
                    disabled={locked}
                    className={inputClass}
                  />
                </Field>

                <Field label="Status">
                  <Switch
                    checked={variant.active}
                    onChange={() => toggleVariantActive(variant.variantId)}
                    disabled={locked}
                  />
                </Field>
              </div>

              {form.variants.length > 1 && (
                <button
                  type="button"
                  onClick={() => confirmDeleteVariant(variant.variantId)}
                  disabled={busy || isEditing}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-400 hover:bg-red-50 hover:text-red-600 disabled:opacity-40"
                  aria-label="Delete variant"
                >
                  <IconTrash size={17} />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Actions: Edit | Clear changes | Submit changes */}
      <div className="flex flex-wrap items-center justify-end gap-3">
        <button
          type="button"
          onClick={startEdit}
          disabled={isEditing || busy}
          className="inline-flex h-11 items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
        >
          <IconEdit size={16} />
          Edit
        </button>

        <button
          type="button"
          onClick={clearChanges}
          disabled={!isEditing || busy}
          className="inline-flex h-11 items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
        >
          <IconX size={16} />
          Clear changes
        </button>

        <button
          type="submit"
          disabled={!isEditing || !hasChanges || busy}
          className="inline-flex h-11 items-center gap-2 rounded-xl bg-slate-900 px-5 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-50"
        >
          <IconCheck size={16} />
          {submitting ? "Saving..." : "Submit changes"}
        </button>
      </div>
    </form>
  );
}

/* ---------- Small pieces ---------- */

function Field({ label, children }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold text-slate-600">
        {label}
      </label>
      {children}
    </div>
  );
}

function Switch({ checked, onChange, disabled }) {
  return (
    <div className="flex h-10 items-center gap-3">
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={onChange}
        disabled={disabled}
        className={`relative h-6 w-11 rounded-full transition disabled:opacity-60 ${
          checked ? "bg-emerald-500" : "bg-red-400"
        }`}
      >
        <span
          className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${
            checked ? "left-[22px]" : "left-0.5"
          }`}
        />
      </button>
      <span className="text-sm font-medium text-slate-700">
        {checked ? "Active" : "Inactive"}
      </span>
    </div>
  );
}
