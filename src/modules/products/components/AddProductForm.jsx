import { useRef } from "react";
import {
  IconCamera,
  IconCheck,
  IconChevronDown,
  IconCopy,
  IconPlus,
  IconTrash,
  IconBox,
} from "@tabler/icons-react";
import useAddProductForm from "../hooks/useAddProductForm";
import PageHeader from "../../../components/PageHeader";

// ============================================================
// STYLES (all repeated tailwind classes live here)
// ============================================================

const styles = {
  // form controls
  input:
    "h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-slate-400 focus:ring-2 focus:ring-slate-100",
  select:
    "h-10 w-full appearance-none rounded-lg border border-slate-200 bg-white px-3 pr-9 text-sm text-slate-700 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-100 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400",
  textarea:
    "w-full resize-none rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-slate-400 focus:ring-2 focus:ring-slate-100",

  // labels
  label: "mb-1.5 block text-xs font-semibold text-slate-700 sm:text-sm",
  miniLabel:
    "mb-1 block text-[10px] font-semibold uppercase tracking-wide text-slate-400 md:hidden",

  // cards
  card: "rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6",
  sideCard: "rounded-xl border border-slate-200 bg-white p-5 shadow-sm",
  variantCard: "rounded-xl border border-slate-200 bg-slate-50/50 p-4 sm:p-5",

  // misc
  emptyHint:
    "rounded-lg border border-dashed border-slate-200 bg-white px-3 py-4 text-center text-xs text-slate-400",
  mutedText: "text-xs text-slate-400",

  // buttons
  primaryButton:
    "h-10 w-full rounded-lg bg-blue-600 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60",
  dashedButton:
    "flex h-10 w-full items-center justify-center gap-2 rounded-lg border bg-slate-900 text-sm font-semibold text-white  transition-all duration-150 active:translate-y-0.1 active:scale-98 hover:border-dashed  disabled:opacity-60",
  smallButton:
    "inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-1 font-medium text-slate-600 transition hover:bg-slate-50",
};

// Size table: [size button] [price] [offer] [discount] [stock]
const SIZE_GRID = "md:grid-cols-[88px_repeat(4,minmax(0,1fr))]";

// ============================================================
// SMALL UI PIECES
// ============================================================

function Label({ htmlFor, required, children }) {
  return (
    <label htmlFor={htmlFor} className={styles.label}>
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
          className={styles.select}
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

function SectionHeader({ title, description }) {
  return (
    <div className="mb-5">
      <h2 className="text-sm font-semibold text-slate-900 sm:text-base">
        {title}
      </h2>
      <p className={`mt-1 ${styles.mutedText}`}>{description}</p>
    </div>
  );
}

function Message({ type, children }) {
  const colors = {
    error: "border-red-200 bg-red-50 text-red-600",
    success: "border-green-200 bg-green-50 text-green-700",
  };

  return (
    <p className={`mb-3 rounded-lg border px-3 py-2 text-xs ${colors[type]}`}>
      {children}
    </p>
  );
}

// ============================================================
// IMAGE SLOT (shared by all sizes of one color)
// ============================================================

function ImageSlot({ previewUrl, imageIndex, disabled, onPick }) {
  const inputRef = useRef(null);

  return (
    <div>
      <button
        type="button"
        disabled={disabled}
        onClick={() => inputRef.current?.click()}
        className="group relative h-36 w-full overflow-hidden rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 transition hover:border-slate-300 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {previewUrl ? (
          <>
            <img
              src={previewUrl}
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
        onChange={onPick}
        className="hidden"
      />
    </div>
  );
}

// ============================================================
// SIZE ROW
// ============================================================

// One number input with an optional prefix (₹) or suffix (%)
function SizeField({
  label,
  name,
  value,
  placeholder,
  prefix,
  suffix,
  max,
  extraClass = "",
  onChange,
}) {
  return (
    <div>
      <span className={styles.miniLabel}>{label}</span>

      <div className="relative">
        {prefix && (
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-slate-400">
            {prefix}
          </span>
        )}

        <input
          type="number"
          name={name}
          min="0"
          max={max}
          value={value}
          placeholder={placeholder}
          aria-label={label}
          onChange={onChange}
          className={`${styles.input} ${prefix ? "pl-7" : ""} ${
            suffix ? "pr-7" : ""
          } ${extraClass}`}
        />

        {suffix && (
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-orange-500">
            {suffix}
          </span>
        )}
      </div>
    </div>
  );
}

function SizeRow({ group, groupIndex, value, form }) {
  const { handleSizeChange, toggleSize, applyToAllSizes } = form;

  const row = group.sizes[String(value.id)];
  const selected = Boolean(row);
  const selectedCount = Object.keys(group.sizes).length;

  const onFieldChange = (e) => handleSizeChange(groupIndex, value.id, e);

  const hasOffer =
    selected &&
    Number(row.offerPrice) > 0 &&
    Number(row.offerPrice) < Number(row.price);

  return (
    <div
      className={`rounded-xl border p-3 transition ${
        selected ? "border-blue-200 bg-blue-50/40" : "border-slate-200 bg-white"
      }`}
    >
      <div className={`grid grid-cols-2 items-end gap-3 ${SIZE_GRID}`}>
        {/* Size toggle button */}
        <button
          type="button"
          onClick={() => toggleSize(groupIndex, value.id)}
          aria-pressed={selected}
          className={`col-span-2 flex h-10 items-center justify-center gap-1.5 rounded-lg border text-sm font-semibold transition md:col-span-1 ${
            selected
              ? "border-blue-600 bg-blue-600 text-white"
              : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50"
          }`}
        >
          {selected && <IconCheck size={15} stroke={2.4} />}
          {value.name}
        </button>

        {selected ? (
          <>
            <SizeField
              label="Price"
              name="price"
              value={row.price}
              placeholder="Price"
              prefix="₹"
              onChange={onFieldChange}
            />
            <SizeField
              label="Offer Price"
              name="offerPrice"
              value={row.offerPrice}
              placeholder="Offer"
              prefix="₹"
              onChange={onFieldChange}
            />
            <SizeField
              label="Discount %"
              name="discount"
              value={row.discount}
              placeholder="0"
              suffix="%"
              max="95"
              extraClass="text-orange-600"
              onChange={onFieldChange}
            />
            <SizeField
              label="Stock"
              name="stockQuantity"
              value={row.stockQuantity}
              placeholder="Stock"
              onChange={onFieldChange}
            />
          </>
        ) : (
          <p className={`col-span-2 md:col-span-4 ${styles.mutedText}`}>
            Click the size to add price &amp; stock
          </p>
        )}
      </div>

      {selected && (
        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-blue-100 pt-2.5 text-xs">
          <div className="flex items-center gap-2">
            <span className="text-slate-500">Customer pays</span>

            {hasOffer && (
              <span className="text-slate-400 line-through">
                ₹{Number(row.price || 0).toFixed(2)}
              </span>
            )}

            <span className="text-sm font-bold text-slate-900">
              ₹{Number(row.offerPrice || row.price || 0).toFixed(2)}
            </span>
          </div>

          {selectedCount > 1 && (
            <button
              type="button"
              onClick={() => applyToAllSizes(groupIndex, value.id)}
              className={styles.smallButton}
            >
              <IconCopy size={13} stroke={1.8} />
              Apply to all selected
            </button>
          )}
        </div>
      )}
    </div>
  );
}

// ============================================================
// SIZES LIST (title + select all / clear + rows)
// ============================================================

function SizesList({ group, groupIndex, form }) {
  const { formData, attributes, attributeValues, selectAllSizes, clearSizes } =
    form;

  const selectedCount = Object.keys(group.sizes).length;
  const attributeName =
    attributes.find((a) => String(a.id) === String(formData.attributeId))
      ?.name || "Sizes";

  return (
    <div>
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold text-slate-700 sm:text-sm">
          {attributeName}
          <span className="ml-1 text-red-500">*</span>
        </span>

        {attributeValues.length > 0 && (
          <div className="flex items-center gap-2 text-xs">
            <button
              type="button"
              onClick={() => selectAllSizes(groupIndex)}
              className="font-semibold text-blue-600 hover:text-blue-700"
            >
              Select all
            </button>

            {selectedCount > 0 && (
              <>
                <span className="text-slate-300">|</span>
                <button
                  type="button"
                  onClick={() => clearSizes(groupIndex)}
                  className="font-semibold text-slate-500 hover:text-slate-700"
                >
                  Clear
                </button>
              </>
            )}
          </div>
        )}
      </div>

      {!formData.attributeId ? (
        <p className={styles.emptyHint}>Select attribute type first</p>
      ) : attributeValues.length === 0 ? (
        <p className={styles.emptyHint}>No values available</p>
      ) : (
        <div className="space-y-2.5">
          {/* Desktop column headings */}
          <div
            className={`hidden gap-3 px-3 text-[10px] font-semibold uppercase tracking-wide text-slate-400 md:grid ${SIZE_GRID}`}
          >
            <span>Size</span>
            <span>Price</span>
            <span>Offer Price</span>
            <span>Discount</span>
            <span>Stock</span>
          </div>

          {attributeValues.map((value) => (
            <SizeRow
              key={value.id}
              group={group}
              groupIndex={groupIndex}
              value={value}
              form={form}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// ============================================================
// COLOR GROUP CARD (color + images + sizes)
// ============================================================

function ColorGroupCard({ group, groupIndex, usedColorIds, form }) {
  const {
    formData,
    colors,
    submitting,
    removeColorGroup,
    handleColorChange,
    handleImageUpload,
  } = form;

  const selectedColor = colors.find(
    (c) => String(c.id) === String(group.colorId),
  );
  const selectedCount = Object.keys(group.sizes).length;

  // Hide colors already used in other variants
  const colorOptions = colors
    .filter(
      (c) =>
        String(c.id) === String(group.colorId) ||
        !usedColorIds.has(String(c.id)),
    )
    .map((c) => ({ id: c.id, name: c.name }));

  return (
    <div className={styles.variantCard}>
      {/* Header */}
      <div className="mb-5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span
            className="h-8 w-8 shrink-0 rounded-full border border-slate-200 shadow-sm"
            style={{ backgroundColor: selectedColor?.hex || "#f1f5f9" }}
          />

          <div>
            <p className="text-sm font-semibold text-slate-800">
              Variant {groupIndex + 1}
              {selectedColor ? ` - ${selectedColor.name}` : ""}
            </p>
            <p className={`mt-0.5 ${styles.mutedText}`}>
              {selectedCount > 0
                ? `${selectedCount} size${selectedCount > 1 ? "s" : ""} selected`
                : "No sizes selected"}
            </p>
          </div>
        </div>

        {formData.colorGroups.length > 1 && (
          <button
            type="button"
            onClick={() => removeColorGroup(groupIndex)}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-400 transition hover:border-red-200 hover:bg-red-50 hover:text-red-500"
            aria-label={`Remove variant ${groupIndex + 1}`}
          >
            <IconTrash size={16} stroke={1.8} />
          </button>
        )}
      </div>

      <div className="space-y-5">
        {/* Color (optional) */}
        <SelectField
          id={`color-${group.id}`}
          label="Color"
          name="colorId"
          value={group.colorId}
          onChange={(e) => handleColorChange(groupIndex, e.target.value)}
          options={colorOptions}
          placeholder="No color"
          className="max-w-sm"
        />

        {/* Images */}
        <div>
          <span className="mb-2 block text-xs font-semibold text-slate-700 sm:text-sm">
            Images
            <span className="ml-1 text-red-500">*</span>
            <span className="ml-2 text-[10px] font-normal text-slate-400">
              Image 1 is the primary image · shared by all sizes
            </span>
          </span>

          <div className="grid grid-cols-2 gap-3">
            {group.images.map((image, imageIndex) => (
              <ImageSlot
                key={imageIndex}
                imageIndex={imageIndex}
                previewUrl={image.previewUrl}
                disabled={submitting}
                onPick={(e) => handleImageUpload(e, groupIndex, imageIndex)}
              />
            ))}
          </div>
        </div>

        {/* Sizes */}
        <SizesList group={group} groupIndex={groupIndex} form={form} />
      </div>
    </div>
  );
}

// ============================================================
// SECTIONS
// ============================================================

function BasicInfoSection({ form }) {
  const {
    formData,
    categories,
    subcategories,
    materials,
    genders,
    handleChange,
  } = form;

  const subcategoryPlaceholder = !formData.categoryId
    ? "Select category first"
    : subcategories.length === 0
      ? "No subcategories"
      : "Select subcategory";

  return (
    <section className={styles.card}>
      <SectionHeader
        title="Basic Information"
        description="Add the basic details of your product."
      />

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
            className={styles.input}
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
          placeholder={subcategoryPlaceholder}
          disabled={!formData.categoryId || subcategories.length === 0}
        />

        <SelectField
          id="gender"
          label="Gender"
          name="gender"
          value={formData.gender}
          onChange={handleChange}
          options={genders}
          placeholder="Select gender"
          required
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

        <div className="sm:col-span-2">
          <Label htmlFor="description" required>
            Description
          </Label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={4}
            placeholder="Write a short description for this product..."
            className={styles.textarea}
          />
        </div>
      </div>
    </section>
  );
}

function VariantsSection({ form }) {
  const { formData, attributes, submitting, handleChange, addColorGroup } =
    form;

  const usedColorIds = new Set(
    formData.colorGroups.map((g) => String(g.colorId)).filter(Boolean),
  );

  return (
    <section className={styles.card}>
      <SectionHeader
        title="Variants"
        description="Optionally pick a color, add images, then select the sizes and fill price & stock for each size."
      />

      {/* Attribute type (Size) is common for every color */}
      <div className="mb-5 max-w-sm">
        <SelectField
          id="attributeId"
          label="Attribute Type"
          name="attributeId"
          value={formData.attributeId}
          onChange={handleChange}
          options={attributes}
          placeholder="Select attribute type (e.g. Size)"
          required
        />
      </div>

      <div className="space-y-5">
        {formData.colorGroups.map((group, groupIndex) => (
          <ColorGroupCard
            key={group.id}
            group={group}
            groupIndex={groupIndex}
            usedColorIds={usedColorIds}
            form={form}
          />
        ))}

        <button
          type="button"
          onClick={addColorGroup}
          disabled={submitting}
          className={styles.dashedButton}
        >
          <IconPlus size={17} stroke={1.8} />
          Add Another Variant
        </button>
      </div>
    </section>
  );
}

function VisibilityCard({ form }) {
  const { formData, toggleActive } = form;

  return (
    <section className={styles.sideCard}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">
        Visibility
      </p>

      <div className="mt-5 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-800">Active Status</p>
          <p className={`mt-1 ${styles.mutedText}`}>Visible to customers</p>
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
  );
}

function FeaturedCard({ form }) {
  const { formData, features, selectFeatured } = form;

  return (
    <section className={styles.sideCard}>
      <p className="text-sm font-semibold text-slate-800">Featured</p>
      <p className={`mt-1 ${styles.mutedText}`}>Highlight this product.</p>

      {features.length === 0 ? (
        <p className={`mt-4 ${styles.mutedText}`}>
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
  );
}

function SubmitCard({ form }) {
  const { summary, submitting, loadingOptions, submitError, submitSuccess } =
    form;

  return (
    <section className={styles.sideCard}>
      <div className="mb-4 flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2.5 text-xs">
        <span className="text-slate-500">
          {summary.colorsCount} color{summary.colorsCount !== 1 && "s"}
        </span>

        <span className="font-semibold text-slate-800">
          {summary.variantsCount} variant{summary.variantsCount !== 1 && "s"}{" "}
          will be created
        </span>
      </div>

      {submitError && <Message type="error">{submitError}</Message>}
      {submitSuccess && <Message type="success">{submitSuccess}</Message>}

      <button
        type="submit"
        disabled={submitting || loadingOptions}
        className={styles.primaryButton}
      >
        {submitting ? "Saving..." : "Add Product"}
      </button>
    </section>
  );
}

// ============================================================
// MAIN FORM
// ============================================================

export default function AddProductForm() {
  const form = useAddProductForm();
  const { loadingOptions, optionsError, handleSubmit } = form;

  return (
    <form className="w-full" onSubmit={handleSubmit} noValidate>
      {/*  PAGE HEADER */}
      <PageHeader
        head={"Add Product"}
        subhead={"Create and publish a new product"}
        icon={<IconBox size={24} stroke={2} />}
      />

      {loadingOptions && (
        <p className="mb-4 text-sm text-slate-500">Loading options...</p>
      )}

      {optionsError && <Message type="error">{optionsError}</Message>}

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_370px]">
        {/* Left column */}
        <div className="space-y-5">
          <BasicInfoSection form={form} />
          <VariantsSection form={form} />
        </div>

        {/* Right column */}
        <div className="space-y-5">
          <VisibilityCard form={form} />
          <FeaturedCard form={form} />
          <SubmitCard form={form} />
        </div>
      </div>
    </form>
  );
}
