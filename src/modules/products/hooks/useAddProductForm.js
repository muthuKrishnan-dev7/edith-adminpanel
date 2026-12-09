import { useEffect, useMemo, useRef, useState } from "react";
import {
  IconGift,
  IconSparkles,
  IconTag,
  IconFlame,
} from "@tabler/icons-react";
import { getOptions } from "../api/GetOptionsApi";
import { addProduct } from "../api/addProductApi";
import { getFeatureIcon, prettyLabel } from "./featureIcons";

// ============================================================
// CONSTANTS
// ============================================================

const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2 MB
const MAX_DISCOUNT = 95;

// Backend does not send icons, so we map them here by feature name
const FEATURE_ICONS = {
  NEW: IconSparkles,
  SALE: IconTag,
  GIFT: IconGift,
};

// ============================================================
// EMPTY FORM SHAPES
// ============================================================

function newId() {
  return typeof crypto !== "undefined" && crypto.randomUUID
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random()}`;
}

// previewUrl = blob: url used only to show the image on screen
function emptyImage(isPrimary, sortOrder) {
  return { previewUrl: "", file: null, isPrimary, sortOrder };
}

function emptySizeRow() {
  return { price: "", offerPrice: "", discount: "", stockQuantity: "" };
}

function emptyColorGroup() {
  return {
    id: newId(),
    colorId: "",
    images: [emptyImage(true, 1), emptyImage(false, 2)],
    sizes: {}, // { [attributeValueId]: sizeRow }
  };
}

function createInitialForm() {
  return {
    name: "",
    description: "",
    featured: "",
    gender: "",
    categoryId: "",
    subcategoryId: "",
    attributeId: "",
    material: "",
    active: true,
    colorGroups: [emptyColorGroup()],
  };
}

// ============================================================
// SMALL HELPERS
// ============================================================

function revokePreview(url) {
  if (url?.startsWith("blob:")) URL.revokeObjectURL(url);
}

function revokeAllPreviews(colorGroups) {
  colorGroups.forEach((group) =>
    group.images.forEach((img) => revokePreview(img.previewUrl)),
  );
}

function toNumberOrNull(value) {
  if (value === "" || value === null || value === undefined) return null;
  const n = Number(value);
  return Number.isNaN(n) ? null : n;
}

// New size gets price / offer / discount of an already selected size (stock stays empty)
function newSizeRowFrom(existingSizes) {
  const firstKey = Object.keys(existingSizes)[0];
  if (!firstKey) return emptySizeRow();

  const { price, offerPrice, discount } = existingSizes[firstKey];
  return { ...emptySizeRow(), price, offerPrice, discount };
}

// ============================================================
// PRICE LOGIC
// ============================================================

function calcOffer(price, discount) {
  const p = Number(price);
  const d = Number(discount) || 0;
  return p > 0 ? (p - (p * d) / 100).toFixed(2) : "";
}

function calcDiscount(price, offer) {
  const p = Number(price);
  const o = Number(offer);
  if (!(p > 0) || !(o >= 0) || o > p) return 0;
  return Math.min(MAX_DISCOUNT, Math.round(((p - o) / p) * 100));
}

// Keeps price / offer / discount in sync whenever one of them changes
function computeSizeRow(current, name, value) {
  const next = { ...current, [name]: value };
  const isNegative = value !== "" && Number(value) < 0;

  if (name === "price") {
    if (isNegative) next.price = "0";
    next.offerPrice = calcOffer(next.price, next.discount);
  }

  if (name === "discount") {
    const d =
      value === ""
        ? ""
        : Math.min(MAX_DISCOUNT, Math.max(0, Number(value) || 0));
    next.discount = d;
    next.offerPrice = calcOffer(next.price, d);
  }

  if (name === "offerPrice") {
    if (isNegative) next.offerPrice = "0";
    const p = Number(next.price);
    if (p > 0 && Number(next.offerPrice) > p) next.offerPrice = String(p);
    next.discount = calcDiscount(next.price, next.offerPrice);
  }

  if (name === "stockQuantity" && isNegative) {
    next.stockQuantity = "0";
  }

  return next;
}

// ============================================================
// BACKEND RESPONSE -> UI OPTIONS
// (if backend field names change, edit only this function)
// ============================================================

function mapOptions(data) {
  return {
    categories: (data.categories || []).map((c) => ({
      id: c.categoryId,
      name: c.categoryName,
      subcategories: (c.subCatList || []).map((s) => ({
        id: s.subcategoryId,
        name: s.subcategoryName,
      })),
    })),

    materials: (data.material || []).map((m) => ({
      id: m.materialId,
      name: m.materialName,
    })),

    genders: (data.gender || []).map((g) => ({
      id: g.genderId,
      name: g.gender,
    })),

    colors: (data.color || []).map((c) => ({
      id: c.colorId,
      name: c.name,
      hex: c.hexCode,
    })),

    // Attribute type + its values (S, M, L, XL...)
    attributes: (data.attributes || []).map((a) => ({
      id: a.attributeTypeId,
      name: a.attributeName,
      values: [...(a.attributeValue || [])]
        .sort((x, y) => x.sortOrder - y.sortOrder)
        .map((v) => ({ id: v.attributeValueId, name: v.label })),
    })),

    features: (data.feature || []).map((f) => ({
      value: f.id,
      label: prettyLabel(f.label),
      icon: getFeatureIcon(f.icon),
    })),
  };
}

// ============================================================
// VALIDATION
// Required : name, description, gender, category, attribute type,
//            primary image + at least one size per color group
// Optional : subcategory, material, featured, color, 2nd image
// ============================================================

function validateForm(formData, attributeValues) {
  if (!formData.name.trim()) return "Product name venum";
  if (!formData.description.trim()) return "Description venum";
  if (!formData.gender) return "Gender select pannunga";
  if (!formData.categoryId) return "Category select pannunga";
  if (!formData.attributeId) return "Attribute type (Size) select pannunga";

  const usedColors = new Set();

  for (let i = 0; i < formData.colorGroups.length; i++) {
    const group = formData.colorGroups[i];
    const n = i + 1;

    // Color is optional, but one color can't be added twice
    if (group.colorId) {
      const colorKey = String(group.colorId);
      if (usedColors.has(colorKey))
        return `Variant ${n}: indha color already add pannitteenga`;
      usedColors.add(colorKey);
    }

    // Image 1 is the primary image
    if (!group.images[0].file)
      return `Variant ${n}: primary image (Image 1) venum`;

    if (Object.keys(group.sizes).length === 0)
      return `Variant ${n}: kuraindhadhu oru size select pannunga`;

    for (const attrValue of attributeValues) {
      const row = group.sizes[String(attrValue.id)];
      if (!row) continue;

      const label = `Variant ${n} / ${attrValue.name}`;

      if (!(Number(row.price) > 0)) return `${label}: price venum`;
      if (row.stockQuantity === "" || Number(row.stockQuantity) < 0)
        return `${label}: stock quantity venum`;
      if (row.offerPrice !== "" && Number(row.offerPrice) > Number(row.price))
        return `${label}: offer price, price vida adhigam aagakoodadhu`;
    }
  }

  return "";
}

// ============================================================
// BUILD REQUEST (multipart/form-data)
//   "product" part -> JSON (variants refer to images by fileIndex)
//   "images"  part -> the real files, in the same order as fileIndex
// One color = one set of images shared by all its sizes,
// so every file is added only once.
// ============================================================

function buildFormData(formData, attributeValues) {
  const files = [];
  const variants = [];

  formData.colorGroups.forEach((group) => {
    const images = group.images
      .filter((img) => img.file)
      .map((img) => {
        files.push(img.file);
        return {
          fileIndex: files.length - 1,
          isPrimary: img.isPrimary,
          sortOrder: img.sortOrder,
        };
      });

    // Follow attributeValues order (S, M, L, XL...)
    attributeValues.forEach((attrValue) => {
      const row = group.sizes[String(attrValue.id)];
      if (!row) return;

      variants.push({
        attributeValue: toNumberOrNull(attrValue.id),
        color: toNumberOrNull(group.colorId), // null when no color picked
        stockQuantity: toNumberOrNull(row.stockQuantity),
        price: toNumberOrNull(row.price),
        discountPrice: toNumberOrNull(row.offerPrice),
        images,
      });
    });
  });

  const product = {
    name: formData.name.trim(),
    description: formData.description.trim(),
    featured: toNumberOrNull(formData.featured),
    gender: toNumberOrNull(formData.gender),
    categoryId: toNumberOrNull(formData.categoryId),
    subcategoryId: toNumberOrNull(formData.subcategoryId),
    attributeId: toNumberOrNull(formData.attributeId),
    material: toNumberOrNull(formData.material),
    active: formData.active,
    variants,
  };

  const body = new FormData();
  body.append(
    "product",
    new Blob([JSON.stringify(product)], { type: "application/json" }),
  );
  files.forEach((file) => body.append("images", file));

  return body;
}

// ============================================================
// HOOK
// ============================================================

export default function useAddProductForm() {
  // ---------- state ----------
  const [options, setOptions] = useState({
    categories: [],
    attributes: [],
    materials: [],
    genders: [],
    colors: [],
    features: [],
  });
  const [formData, setFormData] = useState(createInitialForm);
  const [loadingOptions, setLoadingOptions] = useState(true);
  const [optionsError, setOptionsError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitSuccess, setSubmitSuccess] = useState("");

  // Always holds the latest formData (used in cleanup and handlers)
  const formRef = useRef(formData);
  formRef.current = formData;

  // ---------- effects ----------
  useEffect(() => {
    async function fetchOptions() {
      try {
        const result = await getOptions();
        const data = result?.data ?? result; // works for response or response.data
        setOptions(mapOptions(data));
      } catch (error) {
        console.log("Error fetching options:", error);
        setOptionsError("Options load aagala, page refresh pannunga");
      } finally {
        setLoadingOptions(false);
      }
    }
    fetchOptions();
  }, []);

  // Free blob preview urls when leaving the page
  useEffect(() => {
    return () => revokeAllPreviews(formRef.current.colorGroups);
  }, []);

  // ---------- derived data ----------
  const { categories, attributes, materials, genders, colors, features } =
    options;

  const subcategories = useMemo(() => {
    const selected = categories.find(
      (c) => String(c.id) === String(formData.categoryId),
    );
    return selected?.subcategories || [];
  }, [categories, formData.categoryId]);

  const attributeValues = useMemo(() => {
    const selected = attributes.find(
      (a) => String(a.id) === String(formData.attributeId),
    );
    return selected?.values || [];
  }, [attributes, formData.attributeId]);

  const summary = useMemo(() => {
    const groups = formData.colorGroups;
    return {
      colorsCount: groups.filter((g) => g.colorId).length,
      variantsCount: groups.reduce(
        (sum, g) => sum + Object.keys(g.sizes).length,
        0,
      ),
    };
  }, [formData.colorGroups]);

  // ---------- state update helpers ----------
  function updateGroup(groupIndex, updater) {
    setFormData((prev) => ({
      ...prev,
      colorGroups: prev.colorGroups.map((g, i) =>
        i === groupIndex ? updater(g) : g,
      ),
    }));
  }

  // ============================================================
  // BASIC FIELDS
  // ============================================================

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
      // Category changed -> reset subcategory
      ...(name === "categoryId" ? { subcategoryId: "" } : {}),
      // Attribute type changed -> reset selected sizes of every color
      ...(name === "attributeId"
        ? { colorGroups: prev.colorGroups.map((g) => ({ ...g, sizes: {} })) }
        : {}),
    }));
  }

  function toggleActive() {
    setFormData((prev) => ({ ...prev, active: !prev.active }));
  }

  function selectFeatured(value) {
    setFormData((prev) => ({
      ...prev,
      featured: prev.featured === value ? "" : value, // click again = unselect
    }));
  }

  // ============================================================
  // COLOR GROUPS
  // ============================================================

  function addColorGroup() {
    setFormData((prev) => ({
      ...prev,
      colorGroups: [...prev.colorGroups, emptyColorGroup()],
    }));
  }

  function removeColorGroup(groupIndex) {
    const groups = formRef.current.colorGroups;
    if (groups.length === 1) return; // keep at least 1 group

    groups[groupIndex].images.forEach((img) => revokePreview(img.previewUrl));

    setFormData((prev) => ({
      ...prev,
      colorGroups: prev.colorGroups.filter((_, i) => i !== groupIndex),
    }));
  }

  function handleColorChange(groupIndex, colorId) {
    updateGroup(groupIndex, (g) => ({ ...g, colorId }));
  }

  // ============================================================
  // SIZES (attribute values) inside a color group
  // ============================================================

  function toggleSize(groupIndex, valueId) {
    const key = String(valueId);

    updateGroup(groupIndex, (g) => {
      const sizes = { ...g.sizes };

      if (sizes[key]) {
        delete sizes[key];
      } else {
        sizes[key] = newSizeRowFrom(sizes);
      }

      return { ...g, sizes };
    });
  }

  function selectAllSizes(groupIndex) {
    updateGroup(groupIndex, (g) => {
      const sizes = { ...g.sizes };
      const template = newSizeRowFrom(sizes);

      attributeValues.forEach((v) => {
        const key = String(v.id);
        if (!sizes[key]) sizes[key] = { ...template };
      });

      return { ...g, sizes };
    });
  }

  function clearSizes(groupIndex) {
    updateGroup(groupIndex, (g) => ({ ...g, sizes: {} }));
  }

  function handleSizeChange(groupIndex, valueId, e) {
    const { name, value } = e.target;
    const key = String(valueId);

    updateGroup(groupIndex, (g) => {
      if (!g.sizes[key]) return g;
      return {
        ...g,
        sizes: { ...g.sizes, [key]: computeSizeRow(g.sizes[key], name, value) },
      };
    });
  }

  // Copy one size's price / offer / discount / stock to every selected size
  function applyToAllSizes(groupIndex, sourceValueId) {
    updateGroup(groupIndex, (g) => {
      const source = g.sizes[String(sourceValueId)];
      if (!source) return g;

      const sizes = {};
      Object.keys(g.sizes).forEach((key) => {
        sizes[key] = { ...source };
      });
      return { ...g, sizes };
    });
  }

  // ============================================================
  // IMAGES (only a local preview here, the file is sent on submit)
  // ============================================================

  function handleImageUpload(e, groupIndex, imageIndex) {
    const file = e.target.files[0];
    e.target.value = ""; // lets the same file be picked again

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setSubmitError("Image file mattum select pannunga");
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      setSubmitError("Image size 2 MB ku keezha irukkanum");
      return;
    }

    setSubmitError("");
    setSubmitSuccess("");

    const oldImage = formRef.current.colorGroups[groupIndex].images[imageIndex];
    revokePreview(oldImage.previewUrl);

    updateGroup(groupIndex, (group) => ({
      ...group,
      images: group.images.map((img, i) =>
        i === imageIndex
          ? { ...img, file, previewUrl: URL.createObjectURL(file) }
          : img,
      ),
    }));
  }

  // ============================================================
  // SUBMIT (one API call: product details + image files)
  // ============================================================

  async function handleSubmit(e) {
    e?.preventDefault();
    if (submitting) return;

    const validationError = validateForm(formData, attributeValues);
    if (validationError) {
      setSubmitError(validationError);
      setSubmitSuccess("");
      return;
    }

    setSubmitting(true);
    setSubmitError("");
    setSubmitSuccess("");

    try {
      await addProduct(buildFormData(formData, attributeValues));

      revokeAllPreviews(formData.colorGroups);
      setFormData(createInitialForm());
      setSubmitSuccess("Product successfully add aachu");
    } catch (error) {
      console.log("Add product failed:", error);
      setSubmitError(
        error?.response?.data?.message ||
          "Product add fail aachu, marubadiyum submit pannunga",
      );
    } finally {
      setSubmitting(false);
    }
  }

  // ============================================================
  // PUBLIC API
  // ============================================================

  return {
    // data
    formData,
    categories,
    subcategories,
    attributes,
    attributeValues,
    materials,
    genders,
    colors,
    features,
    summary,

    // status
    loadingOptions,
    optionsError,
    submitting,
    submitError,
    submitSuccess,

    // basic fields
    handleChange,
    toggleActive,
    selectFeatured,

    // color groups
    addColorGroup,
    removeColorGroup,
    handleColorChange,

    // sizes
    toggleSize,
    selectAllSizes,
    clearSizes,
    handleSizeChange,
    applyToAllSizes,

    // images + submit
    handleImageUpload,
    handleSubmit,
  };
}
