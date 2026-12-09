import { Fragment, useState } from "react";
import {
  IconAlertCircle,
  IconArchive,
  IconBox,
  IconCheck,
  IconChevronDown,
  IconEdit,
  IconFilter,
  IconPackage,
  IconRefresh,
  IconSearch,
  IconShoppingBag,
  IconTag,
  IconTrash,
  IconX,
  IconFlame,
} from "@tabler/icons-react";
import useProducts from "../hooks/useProduct";
import { useNavigate } from "react-router-dom";
import PageHeader from "../../../components/PageHeader";

const priceFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const formatPrice = (price) => priceFormatter.format(price);

const TABLE_COLUMNS = [
  { label: "Product", className: "px-4" },
  { label: "Category", className: "px-4" },
  { label: "Price", className: "px-4" },
  { label: "Discount Price", className: "px-4" },
  { label: "Status", className: "px-4" },
  { label: "Actions", className: "px-4 text-right" },
];

/* -------------------------------------------------------------------------- */
/*  Page                                                                      */
/* -------------------------------------------------------------------------- */

export default function Products() {
  const {
    visibleProducts,
    stats,
    isLoading,
    error,
    actionError,
    searchTerm,
    filters,
    filterOptions,
    activeFilterCount,
    updateSearch,
    updateFilter,
    clearFilters,
    hasMore,
    loadingMore,
    totalElements,
    showMore,
    refetch,
    removeProduct,
    removeVariant,
  } = useProducts();

  const [showFilters, setShowFilters] = useState(true);
  const navigate = useNavigate();

  const handleEditProduct = (productId) => {
    navigate(`/admin/dashboard/products/editproduct/${productId}`);
  };

  // Variant edit-um same edit page-ku thaan pogum
  // const handleEditVariant = (product) => {
  //   handleEditProduct(product.id);
  // };

  const handleDeleteProduct = (product) => {
    if (window.confirm(`Delete "${product.name}" and all its variants?`)) {
      removeProduct(product.id);
    }
  };

  const handleDeleteVariant = (product, variant) => {
    if (window.confirm(`Delete variant ${variant.sku}?`)) {
      removeVariant(product.id, variant.id);
    }
  };

  return (
    <section className="space-y-6">
      {/* Header */}
      <PageHeader
        head={"Products Management"}
        subhead={"Manage your store products, pricing and availability."}
        icon={<IconPackage size={24} stroke={2} />}
      />

      {/* Statistics */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard
          icon={IconShoppingBag}
          label="Total Products"
          value={stats.total}
        />

        <StatCard
          icon={IconCheck}
          label="Active Products"
          value={stats.active}
          iconClassName="text-emerald-600"
          iconBackgroundClassName="bg-emerald-50"
        />

        <StatCard
          icon={IconArchive}
          label="Inactive Products"
          value={stats.inactive}
          iconClassName="text-red-600"
          iconBackgroundClassName="bg-red-50"
        />

        <StatCard
          icon={IconBox}
          label="Product Variants"
          value={stats.variants}
          iconClassName="text-blue-600"
          iconBackgroundClassName="bg-blue-50"
        />
      </div>

      {/* Product Management Card */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {/* Search / Filter Header */}
        <div className="border-b border-slate-200 p-4 sm:p-5">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-md">
              <IconSearch
                size={19}
                stroke={2}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="search"
                value={searchTerm}
                onChange={(event) => updateSearch(event.target.value)}
                placeholder="Search product, category, SKU..."
                className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-400 focus:bg-white focus:ring-2 focus:ring-slate-100"
              />
            </div>

            <button
              type="button"
              onClick={() => setShowFilters((current) => !current)}
              className={`inline-flex h-11 items-center justify-center gap-2 rounded-xl border px-4 text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-slate-300 ${
                showFilters || activeFilterCount > 0
                  ? "border-slate-900 bg-slate-900 text-white"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              <IconFilter size={18} stroke={2} />
              Filters
              {activeFilterCount > 0 && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1 text-[11px] font-bold text-slate-900">
                  {activeFilterCount}
                </span>
              )}
            </button>
          </div>

          {/* Filters */}
          {showFilters && (
            <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/70 p-3 sm:p-4">
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                <FilterSelect
                  label="Category"
                  icon={IconPackage}
                  value={filters.category}
                  options={filterOptions.category}
                  onChange={(value) => updateFilter("category", value)}
                />

                <FilterSelect
                  label="Subcategory"
                  icon={IconTag}
                  value={filters.subcategory}
                  options={filterOptions.subcategory}
                  onChange={(value) => updateFilter("subcategory", value)}
                />

                <FilterSelect
                  label="Status"
                  icon={IconCheck}
                  value={filters.status}
                  options={filterOptions.status}
                  onChange={(value) => updateFilter("status", value)}
                />

                <FilterSelect
                  label="Badge"
                  icon={IconTag}
                  value={filters.badge}
                  options={filterOptions.badge}
                  onChange={(value) => updateFilter("badge", value)}
                />
              </div>

              {activeFilterCount > 0 && (
                <div className="mt-3 flex items-center justify-between border-t border-slate-200 pt-3">
                  <p className="text-xs text-slate-500">
                    {activeFilterCount} filter
                    {activeFilterCount > 1 ? "s" : ""} applied
                  </p>

                  <button
                    type="button"
                    onClick={clearFilters}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 hover:text-slate-950"
                  >
                    <IconX size={14} />
                    Clear filters
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Action error (delete / load more fail aana) */}
        {actionError && (
          <p className="border-b border-red-100 bg-red-50 px-5 py-2 text-sm text-red-600">
            {actionError}
          </p>
        )}

        {/* Product Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-900">
                {TABLE_COLUMNS.map((column) => (
                  <th
                    key={column.label}
                    className={`${column.className} py-3.5 text-xs font-semibold uppercase tracking-wide text-white`}
                  >
                    {column.label}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {isLoading ? (
                <TableMessage
                  icon={IconRefresh}
                  iconClassName="animate-spin"
                  title="Loading products..."
                />
              ) : error ? (
                <TableMessage
                  icon={IconAlertCircle}
                  title="Something went wrong"
                  description={error}
                  actionLabel="Try again"
                  onAction={refetch}
                />
              ) : visibleProducts.length === 0 ? (
                <TableMessage
                  icon={IconAlertCircle}
                  title="No products found"
                  description="Try changing your search or filters."
                  actionLabel="Clear filters"
                  onAction={clearFilters}
                />
              ) : (
                visibleProducts.map((product) => (
                  <ProductRow
                    key={product.id}
                    product={product}
                    onEditProduct={handleEditProduct}
                    // onEditVariant={handleEditVariant}
                    onDeleteProduct={handleDeleteProduct}
                    onDeleteVariant={handleDeleteVariant}
                  />
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Footer: count + show more */}
        {!isLoading && !error && visibleProducts.length > 0 && (
          <div className="flex flex-col items-center gap-3 border-t border-slate-200 px-4 py-4 sm:flex-row sm:justify-between sm:px-5">
            <p className="text-xs text-slate-500 sm:text-sm">
              Showing{" "}
              <span className="font-semibold text-slate-700">
                {visibleProducts.length}
              </span>{" "}
              of{" "}
              <span className="font-semibold text-slate-700">
                {totalElements}
              </span>{" "}
              products
            </p>

            {hasMore && (
              <button
                type="button"
                onClick={showMore}
                disabled={loadingMore}
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-300 disabled:opacity-60"
              >
                {loadingMore ? "Loading..." : "Show more"}
                <IconChevronDown size={16} stroke={2} />
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Product row (+ expandable variants)                                       */
/* -------------------------------------------------------------------------- */

function ProductRow({
  product,
  onEditProduct,
  onEditVariant,
  onDeleteProduct,
  onDeleteVariant,
}) {
  const [isExpanded, setIsExpanded] = useState(false);

  // Parent row-la first variant-oda price / discount kaattrom
  const [displayVariant] = product.variants;
  const variantCount = product.variants.length;
  const hasMultipleVariants = variantCount > 1;

  return (
    <Fragment>
      <tr className="group transition-colors hover:bg-slate-50/70">
        {/* Product image + name + stock (+ variants toggle) */}
        <td className="px-4 py-4">
          <div className="flex items-center gap-3">
            <ProductImage src={product.image} alt={product.name} />

            <div className="min-w-0">
              <p className="max-w-[230px] truncate text-sm font-semibold text-slate-800">
                {product.name}
              </p>

              <div className="mt-1 flex items-center gap-2">
                <p
                  className={`text-xs ${
                    product.totalStock > 0
                      ? "text-slate-400"
                      : "font-semibold text-red-600"
                  }`}
                >
                  {product.totalStock > 0
                    ? `${product.totalStock} stock`
                    : "Out of stock"}
                </p>

                {hasMultipleVariants && (
                  <button
                    type="button"
                    onClick={() => setIsExpanded((current) => !current)}
                    aria-expanded={isExpanded}
                    className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-1.5 py-0.5 text-[11px] font-semibold text-slate-600 transition hover:bg-slate-200"
                  >
                    {variantCount} variants
                    <IconChevronDown
                      size={12}
                      stroke={2.5}
                      className={`transition-transform ${
                        isExpanded ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                )}
              </div>
            </div>
          </div>
        </td>

        {/* Category + subcategory */}
        <td className="px-4 py-4">
          <p className="text-sm font-medium text-slate-700">
            {product.category}
          </p>
          <p className="mt-0.5 text-xs text-slate-400">{product.subcategory}</p>
        </td>

        {/* Price */}
        <td className="px-4 py-4">
          <span className="text-sm font-semibold text-slate-800">
            {displayVariant ? formatPrice(displayVariant.price) : "—"}
          </span>
        </td>

        {/* Discount price + percentage */}
        <td className="px-4 py-4">
          <DiscountCell variant={displayVariant} />
        </td>

        {/* Status */}
        <td className="px-4 py-4">
          <StatusBadge isActive={product.isActive} />
        </td>

        {/* Actions */}
        <td className="px-4 py-4">
          <div className="flex items-center justify-end gap-1">
            <EditButton
              label={`Edit ${product.name}`}
              onClick={() => onEditProduct(product.id)}
            />
            <DeleteButton
              label={`Delete ${product.name}`}
              onClick={() => onDeleteProduct(product)}
            />
          </div>
        </td>
      </tr>

      {/* Expanded variants */}
      {hasMultipleVariants && isExpanded && (
        <tr className="bg-slate-50/60">
          <td colSpan={TABLE_COLUMNS.length} className="px-5 py-4">
            <VariantTable
              product={product}
              onEdit={onEditVariant}
              onDelete={onDeleteVariant}
            />
          </td>
        </tr>
      )}
    </Fragment>
  );
}

function VariantTable({ product, onEdit, onDelete }) {
  const headings = [
    "Variant",
    "Stock",
    "Price",
    "Discount Price",
    "STATUS",
    "Actions",
  ];

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="border-b border-slate-200 bg-slate-50">
            {headings.map((label, index) => (
              <th
                key={label}
                className={`px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wide text-slate-500 ${
                  index === headings.length - 1 ? "text-right" : ""
                }`}
              >
                {label}
              </th>
            ))}
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-100">
          {product.variants.map((variant) => (
            <tr key={variant.id} className="hover:bg-slate-50/70">
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <ProductImage
                    src={variant.image}
                    alt={`${product.name} ${variant.color}`}
                    size="sm"
                  />

                  <div>
                    <p className="text-sm font-semibold text-slate-800">
                      Size {variant.size}
                    </p>

                    <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-400">
                      <span
                        className="h-2.5 w-2.5 rounded-full border border-slate-300"
                        style={{ backgroundColor: variant.hexcode }}
                      />
                      {variant.color}
                    </p>
                  </div>
                </div>
              </td>

              <td className="px-4 py-3 text-sm">
                {variant.stock > 0 ? (
                  <span className="text-slate-700">{variant.stock}</span>
                ) : (
                  <span className="font-semibold text-red-600">
                    0 · Out of stock
                  </span>
                )}
              </td>

              <td className="px-4 py-3 text-sm font-semibold text-slate-800">
                {formatPrice(variant.price)}
              </td>

              <td className="px-4 py-3">
                <DiscountCell variant={variant} />
              </td>

              <td className="px-4 py-3">
                <StatusBadge isActive={variant.isActive} />
              </td>

              <td className="px-4 py-3">
                <div className="flex items-center justify-end gap-1">
                  {/* <EditButton
                    label={`Edit variant ${variant.sku}`}
                    onClick={() => onEdit(product, variant)}
                  /> */}
                  <DeleteButton
                    label={`Delete variant ${variant.sku}`}
                    onClick={() => onDelete(product, variant)}
                  />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Small reusable pieces                                                     */
/* -------------------------------------------------------------------------- */

function DiscountCell({ variant }) {
  if (!variant?.discountPrice) {
    return <span className="text-sm text-slate-400">—</span>;
  }

  return (
    <div>
      <p className="text-sm font-bold text-slate-900">
        {formatPrice(variant.discountPrice)}
      </p>

      {variant.discountPercent > 0 && (
        <span className="mt-1 inline-flex rounded-md bg-emerald-50 px-1.5 py-0.5 text-xs font-semibold text-emerald-700">
          {variant.discountPercent}% OFF
        </span>
      )}
    </div>
  );
}

function StatusBadge({ isActive }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
        isActive ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-600"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          isActive ? "bg-emerald-500" : "bg-red-500"
        }`}
      />
      {isActive ? "Active" : "Inactive"}
    </span>
  );
}

function ProductImage({ src, alt, size = "md" }) {
  const sizeClassName = size === "sm" ? "h-9 w-9" : "h-11 w-11";

  return (
    <div
      className={`${sizeClassName} flex shrink-0 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-slate-100`}
    >
      {src ? (
        <img src={src} alt={alt} className="h-full w-full object-cover" />
      ) : (
        <IconBox size={18} className="text-slate-400" />
      )}
    </div>
  );
}

function EditButton({ label, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title="Edit"
      className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-200"
    >
      <IconEdit size={17} stroke={2} />
    </button>
  );
}

function DeleteButton({ label, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title="Delete"
      className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition hover:bg-red-50 hover:text-red-600 focus:outline-none focus:ring-2 focus:ring-red-100"
    >
      <IconTrash size={17} stroke={2} />
    </button>
  );
}

function TableMessage({
  icon: Icon,
  iconClassName = "",
  title,
  description,
  actionLabel,
  onAction,
}) {
  return (
    <tr>
      <td colSpan={TABLE_COLUMNS.length}>
        <div className="flex min-h-60 flex-col items-center justify-center px-6 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100">
            <Icon size={23} className={`text-slate-400 ${iconClassName}`} />
          </div>

          <h3 className="mt-3 text-sm font-semibold text-slate-800">{title}</h3>

          {description && (
            <p className="mt-1 text-sm text-slate-500">{description}</p>
          )}

          {actionLabel && (
            <button
              type="button"
              onClick={onAction}
              className="mt-4 text-sm font-semibold text-slate-900 underline underline-offset-4"
            >
              {actionLabel}
            </button>
          )}
        </div>
      </td>
    </tr>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  iconClassName = "text-slate-600",
  iconBackgroundClassName = "bg-slate-100",
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-slate-500 sm:text-sm">
            {label}
          </p>

          <p className="mt-2 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            {value.toLocaleString("en-IN")}
          </p>
        </div>

        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${iconBackgroundClassName}`}
        >
          <Icon size={20} stroke={2} className={iconClassName} />
        </div>
      </div>
    </div>
  );
}

function FilterSelect({ label, icon: Icon, value, options, onChange }) {
  return (
    <div>
      <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-600">
        <Icon size={14} stroke={2} />
        {label}
      </label>

      <div className="relative">
        <select
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="h-10 w-full appearance-none rounded-lg border border-slate-200 bg-white px-3 pr-9 text-sm text-slate-700 outline-none transition hover:border-slate-300 focus:border-slate-400 focus:ring-2 focus:ring-slate-100"
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        <IconChevronDown
          size={16}
          stroke={2}
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
        />
      </div>
    </div>
  );
}
