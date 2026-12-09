import { useCallback, useEffect, useMemo, useState } from "react";
import { getProducts } from "../api/getProductApi";
import { deleteProduct, deleteVariant } from "../api/deleteProductApi";

export const PAGE_SIZE = 20;
export const ALL = "ALL";

const DEFAULT_FILTERS = {
  category: ALL,
  subcategory: ALL,
  status: ALL,
  badge: ALL,
};

const STATUS_OPTIONS = [
  { value: ALL, label: "All Status" },
  { value: "active", label: "Active" },
  { value: "inactive", label: "Inactive" },
];

/* ---------- API response -> UI shape ---------- */

const getPrimaryImage = (images = []) => {
  const primary = images.find((img) => img.isPrimary) ?? images[0];
  return primary?.imageUrl ?? null;
};

const toVariant = (v) => {
  // discount 0 (or null) means no discount; otherwise it must be lower than the price
  const hasDiscount = v.discountPrice > 0 && v.discountPrice < v.price;

  return {
    id: v.id,
    size: v.attributeValue?.name ?? "",
    color: v.color?.name ?? "",
    hexcode: v.color?.hexCode ?? "",
    sku: v.sku ?? "",
    stock: v.stockQuantity ?? 0,
    price: v.price,
    discountPrice: hasDiscount ? v.discountPrice : null,
    discountPercent: hasDiscount
      ? Math.round(((v.price - v.discountPrice) / v.price) * 100)
      : 0,
    image: getPrimaryImage(v.images),
    isActive: Boolean(v.active), // this line was missing
  };
};

// total stock and image-ai variants-la irundhu calculate pannum
const withSummary = (product, variants) => ({
  ...product,
  variants,
  totalStock: variants.reduce((sum, v) => sum + v.stock, 0),
  image: variants[0]?.image ?? null,
});

const toProduct = (p) =>
  withSummary(
    {
      id: p.id,
      name: p.name ?? "",
      category: p.category?.name ?? "",
      subcategory: p.subcategory?.name ?? "",
      badge: p.feature?.name ?? null,
      isActive: p.active,
    },
    (p.variants ?? []).map(toVariant),
  );

const buildOptions = (allLabel, values) => [
  { value: ALL, label: allLabel },
  ...[...new Set(values.filter(Boolean))]
    .sort()
    .map((value) => ({ value, label: value })),
];

const errorMessage = (err, fallback) =>
  err?.response?.data?.message || err?.message || fallback;

/* ---------- Hook ---------- */

export default function useProducts() {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(0);
  const [isLast, setIsLast] = useState(true);
  const [totalElements, setTotalElements] = useState(0);

  const [isLoading, setIsLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(null);
  const [actionError, setActionError] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState(DEFAULT_FILTERS);

  // Oru page load pannum. page 0 na list replace, illana keela add
  const loadPage = useCallback(async (pageNumber) => {
    const res = await getProducts(pageNumber, PAGE_SIZE);
    const data = res.data; // { content, page, last, totalElements }
    const items = data.content.map(toProduct);

    setProducts((current) =>
      pageNumber === 0 ? items : [...current, ...items],
    );
    setPage(data.page);
    setIsLast(data.last);
    setTotalElements(data.totalElements);
  }, []);

  const fetchProducts = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      await loadPage(0);
    } catch (err) {
      console.error(err);
      setError("Unable to load products. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }, [loadPage]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const showMore = async () => {
    setLoadingMore(true);
    setActionError("");
    try {
      await loadPage(page + 1);
    } catch (err) {
      setActionError(errorMessage(err, "Could not load more products."));
    } finally {
      setLoadingMore(false);
    }
  };

  /* ---------- Stats ---------- */

  const stats = useMemo(
    () => ({
      total: totalElements,
      active: products.filter((p) => p.isActive).length,
      inactive: products.filter((p) => !p.isActive).length,
      variants: products.reduce((sum, p) => sum + p.variants.length, 0),
    }),
    [products, totalElements],
  );

  /* ---------- Search and filters ---------- */

  const filterOptions = useMemo(
    () => ({
      category: buildOptions(
        "All Categories",
        products.map((p) => p.category),
      ),
      subcategory: buildOptions(
        "All Subcategories",
        products.map((p) => p.subcategory),
      ),
      status: STATUS_OPTIONS,
      badge: buildOptions(
        "All Badges",
        products.map((p) => p.badge),
      ),
    }),
    [products],
  );

  const filteredProducts = useMemo(() => {
    const search = searchTerm.toLowerCase().trim();

    return products.filter((p) => {
      const matchesSearch =
        !search ||
        p.name.toLowerCase().includes(search) ||
        p.category.toLowerCase().includes(search) ||
        p.subcategory.toLowerCase().includes(search) ||
        p.variants.some((v) => v.sku.toLowerCase().includes(search));

      const matchesCategory =
        filters.category === ALL || p.category === filters.category;
      const matchesSubcategory =
        filters.subcategory === ALL || p.subcategory === filters.subcategory;
      const matchesStatus =
        filters.status === ALL || (filters.status === "active") === p.isActive;
      const matchesBadge = filters.badge === ALL || p.badge === filters.badge;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesSubcategory &&
        matchesStatus &&
        matchesBadge
      );
    });
  }, [products, searchTerm, filters]);

  const activeFilterCount = Object.values(filters).filter(
    (v) => v !== ALL,
  ).length;

  const updateSearch = (value) => setSearchTerm(value);
  const updateFilter = (name, value) =>
    setFilters((cur) => ({ ...cur, [name]: value }));
  const clearFilters = () => {
    setFilters(DEFAULT_FILTERS);
    setSearchTerm("");
  };

  /* ---------- Delete: first server, apram screen ---------- */

  const removeProduct = async (productId) => {
    setActionError("");
    try {
      await deleteProduct(productId);
      setProducts((cur) => cur.filter((p) => p.id !== productId));
      setTotalElements((n) => n - 1);
    } catch (err) {
      setActionError(errorMessage(err, "Could not delete the product."));
    }
  };

  const removeVariant = async (productId, variantId) => {
    setActionError("");
    try {
      await deleteVariant(productId, variantId);
      setProducts((cur) =>
        cur
          .map((p) =>
            p.id === productId
              ? withSummary(
                  p,
                  p.variants.filter((v) => v.id !== variantId),
                )
              : p,
          )
          // Last variant delete aana product-um remove aagum
          .filter((p) => p.variants.length > 0),
      );
    } catch (err) {
      setActionError(errorMessage(err, "Could not delete the variant."));
    }
  };

  return {
    visibleProducts: filteredProducts,
    filteredProducts,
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

    hasMore: !isLast,
    loadingMore,
    totalElements,
    showMore,

    refetch: fetchProducts,
    removeProduct,
    removeVariant,
  };
}
