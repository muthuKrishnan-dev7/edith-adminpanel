import {
  IconCamera,
  IconChevronDown,
  IconPlus,
  IconTrash,
  IconRefresh,
} from "@tabler/icons-react";
import useAddProductForm from "../hooks/useAddProductForm";
6
const inputClass =
  "h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-slate-400 focus:ring-2 focus:ring-slate-100";

const selectClass =
  "h-10 w-full appearance-none rounded-lg border border-slate-200 bg-white px-3 pr-9 text-sm text-slate-700 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-100 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400";

const labelClass =
  "mb-1.5 block text-xs font-semibold text-slate-700 sm:text-sm";

function Label({ htmlFor, required, children }) {
  return (
    <label htmlFor={htmlFor} className={labelClass}>
      {children}
      {required && <span className="ml-1 text-red-500">*</span>}
    </label>
  );
}

function SelectField({
  id,
  label,
  name,
  value,
  onChange,
  options,
  placeholder,
  required,
  disabled,
  className = "",
}) {
  return (
    <div className={className}>
      <Label htmlFor={id} required={required}>
        {label}
      </Label>

      <div className="relative">
        <select
          id={id}
          name={name}
          value={value}
          onChange={onChange}
          disabled={disabled}
          className={selectClass}
        >
          <option value="">{placeholder}</option>

          {options.map((option) => (
            <option key={option.id} value={option.id}>
              {option.name}
            </option>
          ))}
        </select>

        <IconChevronDown
          size={16}
          stroke={1.8}
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
        />
      </div>
    </div>
  );
}

export default function AddProductForm({ onClose }) {
  const {
    formData,
    categories,
    subcategories,
    attributes,
    attributeValues,
    materials,
    genders,
    colors,
    features,
    loadingOptions,
    optionsError,
    submitting,
    submitError,
    submitSuccess,
    handleChange,
    handleVariantChange,
    toggleActive,
    selectFeatured,
    addVariant,
    removeVariant,
    handleImageUpload,
    handleSubmit,
    getFileInputRef,
  } = useAddProductForm();

  return (
    <form className="w-full" onSubmit={handleSubmit} noValidate>
      {/* ==================== Header ==================== */}
      <div className="mb-6 flex items-start justify-between gap-4 text-slate-900">
        <div>
          <h1 className="text-xl font-bold tracking-tight sm:text-2xl">
            Add Product
          </h1>

          <p className="mt-1 text-xs sm:text-sm">
            Create and publish a new product
          </p>
        </div>

        <button
          type="button"
          onClick={() => window.location.reload()}
          className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium shadow-sm transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-300"
        >
          <IconRefresh size={18} stroke={2} />
          Refresh
        </button>
      </div>

      {loadingOptions && (
        <p className="mb-4 text-sm text-slate-500">Loading options...</p>
      )}

      {optionsError && (
        <p className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600">
          {optionsError}
        </p>
      )}

      {/* ==================== Main Grid ==================== */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_370px]">
        <div className="space-y-5">
          {/* ==================== Basic Information ==================== */}
          <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
            <div className="mb-5">
              <h2 className="text-sm font-semibold text-slate-900 sm:text-base">
                Basic Information
              </h2>

              <p className="mt-1 text-xs text-slate-400">
                Add the basic details of your product.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Label htmlFor="name" required>
                  Product Name
                </Label>

                <input
                  id="name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter product name"
                  className={inputClass}
                />
              </div>

              <SelectField
                id="categoryId"
                label="Category"
                name="categoryId"
                value={formData.categoryId}
                onChange={handleChange}
                options={categories}
                placeholder="Select category"
                required
              />

              <SelectField
                id="subcategoryId"
                label="Subcategory"
                name="subcategoryId"
                value={formData.subcategoryId}
                onChange={handleChange}
                options={subcategories}
                placeholder={
                  !formData.categoryId
                    ? "Select category first"
                    : subcategories.length === 0
                      ? "No subcategories"
                      : "Select subcategory"
                }
                required={subcategories.length > 0}
                disabled={!formData.categoryId || subcategories.length === 0}
              />

              <SelectField
                id="attributeId"
                label="Attribute Type"
                name="attributeId"
                value={formData.attributeId}
                onChange={handleChange}
                options={attributes}
                placeholder="Select attribute type"
              />

              <SelectField
                id="material"
                label="Material"
                name="material"
                value={formData.material}
                onChange={handleChange}
                options={materials}
                placeholder="Select material"
              />

              <SelectField
                id="gender"
                label="Gender"
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                options={genders}
                placeholder="Select gender"
              />

              <div className="sm:col-span-2">
                <Label htmlFor="description">Description</Label>

                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Write a short description for this product..."
                  className="w-full resize-none rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-slate-400 focus:ring-2 focus:ring-slate-100"
                />
              </div>
            </div>
          </section>

          {/* ==================== Variants ==================== */}
          <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
            <div className="mb-5">
              <h2 className="text-sm font-semibold text-slate-900 sm:text-base">
                Variants
              </h2>

              <p className="mt-1 text-xs text-slate-400">
                Add pricing, stock, attributes and images for each variant.
              </p>
            </div>

            <div className="space-y-5">
              {formData.variants.map((variant, variantIndex) => (
                <div
                  key={variant.id}
                  className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 sm:p-5"
                >
                  {/* Variant Header */}
                  <div className="mb-5 flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-slate-800">
                        Variant {variantIndex + 1}
                      </p>

                      <p className="mt-0.5 text-xs text-slate-400">
                        Configure variant details
                      </p>
                    </div>

                    {formData.variants.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeVariant(variantIndex)}
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-400 transition hover:border-red-200 hover:bg-red-50 hover:text-red-500"
                        aria-label={`Remove variant ${variantIndex + 1}`}
                      >
                        <IconTrash size={16} stroke={1.8} />
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {/* Attribute Value (selected attribute type-oda values) */}
                    <SelectField
                      id={`attributeValue-${variant.id}`}
                      label="Attribute Value"
                      name="attributeValue"
                      value={variant.attributeValue}
                      onChange={(e) => handleVariantChange(variantIndex, e)}
                      options={attributeValues}
                      placeholder={
                        !formData.attributeId
                          ? "Select attribute type first"
                          : attributeValues.length === 0
                            ? "No values available"
                            : "Select attribute value"
                      }
                      disabled={
                        !formData.attributeId || attributeValues.length === 0
                      }
                    />

                    {/* Color (DB colors dropdown) */}
                    <SelectField
                      id={`color-${variant.id}`}
                      label="Color"
                      name="color"
                      value={variant.color}
                      onChange={(e) => handleVariantChange(variantIndex, e)}
                      options={colors.map((c) => ({
                        id: c.name,
                        name: c.name,
                      }))}
                      placeholder="Select color"
                    />

                    {/* Stock Quantity */}
                    <div>
                      <Label htmlFor={`stockQuantity-${variant.id}`} required>
                        Stock Quantity
                      </Label>

                      <input
                        id={`stockQuantity-${variant.id}`}
                        type="number"
                        name="stockQuantity"
                        min="0"
                        value={variant.stockQuantity}
                        placeholder="Enter quantity"
                        onChange={(e) => handleVariantChange(variantIndex, e)}
                        className={inputClass}
                      />
                    </div>

                    {/* Price */}
                    <div>
                      <Label htmlFor={`price-${variant.id}`} required>
                        Price
                      </Label>

                      <div className="relative">
                        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-slate-400">
                          ₹
                        </span>

                        <input
                          id={`price-${variant.id}`}
                          type="number"
                          name="price"
                          min="0"
                          value={variant.price}
                          placeholder="0.00"
                          onChange={(e) => handleVariantChange(variantIndex, e)}
                          className={`${inputClass} pl-8`}
                        />
                      </div>
                    </div>

                    {/* Offer Price */}
                    <div>
                      <Label htmlFor={`offerPrice-${variant.id}`}>
                        Offer Price
                      </Label>

                      <div className="relative">
                        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-slate-400">
                          ₹
                        </span>

                        <input
                          id={`offerPrice-${variant.id}`}
                          type="number"
                          name="offerPrice"
                          min="0"
                          value={variant.offerPrice}
                          placeholder="0.00"
                          onChange={(e) => handleVariantChange(variantIndex, e)}
                          className={`${inputClass} pl-8`}
                        />
                      </div>
                    </div>

                    {/* Discount */}
                    <div className="rounded-xl border border-orange-100 bg-orange-50/60 p-4 sm:col-span-2">
                      <div className="mb-4 flex items-center justify-between gap-4">
                        <div>
                          <p className="text-sm font-semibold text-slate-800">
                            Discount
                          </p>

                          <p className="mt-0.5 text-[11px] text-slate-400">
                            Adjust the discount percentage
                          </p>
                        </div>

                        <div className="flex items-center rounded-lg border border-orange-200 bg-white">
                          <input
                            type="number"
                            name="discount"
                            min="0"
                            max="90"
                            value={variant.discount}
                            onChange={(e) =>
                              handleVariantChange(variantIndex, e)
                            }
                            aria-label="Discount percentage"
                            className="h-9 w-14 bg-transparent px-2 text-center text-sm font-semibold text-orange-600 outline-none"
                          />

                          <span className="pr-3 text-sm text-orange-500">
                            %
                          </span>
                        </div>
                      </div>

                      <input
                        type="range"
                        name="discount"
                        min="0"
                        max="90"
                        value={variant.discount || 0}
                        onChange={(e) => handleVariantChange(variantIndex, e)}
                        aria-label="Discount slider"
                        className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-slate-300 accent-orange-500"
                      />

                      <div className="mt-2 flex justify-between text-[10px] text-slate-400">
                        <span>0%</span>
                        <span>45%</span>
                        <span>90%</span>
                      </div>

                      <div className="mt-4 flex flex-col gap-2 border-t border-orange-100 pt-3 text-xs sm:flex-row sm:items-center sm:justify-between">
                        <span className="text-slate-500">Customer pays</span>

                        <div className="flex items-center gap-2">
                          {Number(variant.offerPrice) > 0 &&
                            Number(variant.offerPrice) <
                              Number(variant.price) && (
                              <span className="text-slate-400 line-through">
                                ₹{Number(variant.price || 0).toFixed(2)}
                              </span>
                            )}

                          <span className="text-base font-bold text-slate-900">
                            ₹
                            {Number(
                              variant.offerPrice || variant.price || 0,
                            ).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Variant Images */}
                    <div className="sm:col-span-2">
                      <span className="mb-2 block text-xs font-semibold text-slate-700 sm:text-sm">
                        Variant Images
                        <span className="ml-1 text-red-500">*</span>
                        <span className="ml-2 text-[10px] font-normal text-slate-400">
                          Image 1 is the primary image
                        </span>
                      </span>

                      <div className="grid grid-cols-2 gap-3">
                        {[0, 1].map((imageIndex) => {
                          const imageUrl = variant.images[imageIndex]?.imgUrl;

                          const inputRef = getFileInputRef(
                            variant.id,
                            imageIndex,
                          );

                          return (
                            <div key={imageIndex}>
                              <button
                                type="button"
                                disabled={submitting}
                                onClick={() => inputRef.current?.click()}
                                className="group relative h-36 w-full overflow-hidden rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 transition hover:border-slate-300 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-60"
                              >
                                {imageUrl ? (
                                  <>
                                    <img
                                      src={imageUrl}
                                      alt={`Image ${imageIndex + 1}`}
                                      className="h-full w-full object-contain p-2"
                                    />

                                    <div className="absolute inset-0 flex items-center justify-center bg-slate-900/50 opacity-0 transition-opacity group-hover:opacity-100">
                                      <span className="rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm">
                                        Replace Image
                                      </span>
                                    </div>
                                  </>
                                ) : (
                                  <div className="flex h-full flex-col items-center justify-center">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-400 shadow-sm">
                                      <IconCamera size={20} stroke={1.6} />
                                    </div>

                                    <span className="mt-2 text-xs font-medium text-slate-600">
                                      Image {imageIndex + 1}
                                    </span>

                                    <span className="mt-0.5 text-[10px] text-slate-400">
                                      Click to upload
                                    </span>
                                  </div>
                                )}
                              </button>

                              <input
                                ref={inputRef}
                                type="file"
                                accept="image/*"
                                onChange={(e) =>
                                  handleImageUpload(e, variantIndex, imageIndex)
                                }
                                className="hidden"
                              />
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Add Variant */}
              <button
                type="button"
                onClick={addVariant}
                disabled={submitting}
                className="flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-dashed border-slate-300 bg-white text-sm font-semibold text-slate-600 transition hover:border-slate-400 hover:bg-slate-50 disabled:opacity-60"
              >
                <IconPlus size={17} stroke={1.8} />
                Add Variant
              </button>
            </div>
          </section>
        </div>

        <div className="space-y-5">
          {/* Visibility */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">
              Visibility
            </p>

            <div className="mt-5 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-slate-800">
                  Active Status
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  Visible to customers
                </p>
              </div>

              <button
                type="button"
                onClick={toggleActive}
                className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                  formData.active ? "bg-blue-600" : "bg-slate-300"
                }`}
                aria-label="Toggle product visibility"
                aria-pressed={formData.active}
              >
                <span
                  className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition ${
                    formData.active ? "left-[22px]" : "left-0.5"
                  }`}
                />
              </button>
            </div>
          </section>

          {/* Featured */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div>
              <p className="text-sm font-semibold text-slate-800">Featured</p>

              <p className="mt-1 text-xs text-slate-400">
                Highlight this product.
              </p>
            </div>

            {features.length === 0 ? (
              <p className="mt-4 text-xs text-slate-400">
                No featured options available.
              </p>
            ) : (
              <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-2">
                {features.map((option) => {
                  const OptionIcon = option.icon;

                  const isSelected = formData.featured === option.value;

                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => selectFeatured(option.value)}
                      aria-pressed={isSelected}
                      className={`flex min-h-[68px] flex-col items-center justify-center gap-1.5 rounded-lg border px-2 py-2 text-center transition ${
                        isSelected
                          ? "border-blue-300 bg-blue-50 text-blue-600 ring-1 ring-blue-100"
                          : "border-slate-200 bg-white text-slate-500 hover:border-slate-300 hover:bg-slate-50"
                      }`}
                    >
                      <OptionIcon size={18} stroke={1.8} />

                      <span className="line-clamp-1 text-[10px] font-semibold">
                        {option.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </section>

          {/* Submit */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            {submitError && (
              <p className="mb-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-600">
                {submitError}
              </p>
            )}

            {submitSuccess && (
              <p className="mb-3 rounded-lg border border-green-200 bg-green-50 px-3 py-2 text-xs text-green-700">
                {submitSuccess}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting || loadingOptions}
              className="h-10 w-full rounded-lg bg-blue-600 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? "Saving..." : "Add Product"}
            </button>
          </section>
        </div>
      </div>
    </form>
  );
}
