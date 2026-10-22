import { useEffect, useMemo, useRef, useState } from "react";
import { IconGift, IconSparkles, IconTag } from "@tabler/icons-react";
import { getOptions } from "../api/GetOptionsApi";
import { uploadImage } from "../api/uploadImageApi";
import { addProduct } from "../api/addProductApi";

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB
const MAX_DISCOUNT = 90;

// Feature icons: backend icon anuppaadhu, so inga map pannurom
const FEATURE_ICONS = {
  NEW: IconSparkles,
  SALE: IconTag,
  GIFT: IconGift,
};

// ============================================================
// HELPERS
// ============================================================

function newId() {
  return typeof crypto !== "undefined" && crypto.randomUUID
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random()}`;
}

function emptyImage(isPrimary, sortOrder) {
  return { imgUrl: "", publicId: "", file: null, isPrimary, sortOrder };
}

function emptyVariant() {
  return {
    id: newId(), // stable key (UI mattum, payload-la pogaadhu)
    attributeValue: "", // selected attribute value-oda ID
    color: "",
    stockQuantity: "",
    price: "",
    offerPrice: "",
    discount: "",
    images: [emptyImage(true, 1), emptyImage(false, 2)],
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
    variants: [emptyVariant()],
  };
}

function revokePreview(url) {
  if (url?.startsWith("blob:")) URL.revokeObjectURL(url);
}

function toNumberOrNull(value) {
  if (value === "" || value === null || value === undefined) return null;
  const n = Number(value);
  return Number.isNaN(n) ? null : n;
}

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

// Upload aana results-ah variants mela apply pannum (pure function)
function applyUploads(variants, uploaded) {
  return variants.map((variant, vi) => ({
    ...variant,
    images: variant.images.map((img, ii) => {
      const hit = uploaded.find(
        (u) => u.vi === vi && u.ii === ii && u.file === img.file,
      );
      return hit
        ? { ...img, imgUrl: hit.url, publicId: hit.publicId, file: null }
        : img;
    }),
  }));
}

// Backend ku pogura final payload
// attributeValue-ku id (attributeValueId) and text (attributeValue) rendume anuppurom,
// so VariantRequest DTO edhu expect pannalum work aagum
function buildPayload(formData, variants, attributeValues) {
  return {
    name: formData.name.trim(),
    description: formData.description.trim(),
    featured: toNumberOrNull(formData.featured),
    gender: toNumberOrNull(formData.gender),
    categoryId: toNumberOrNull(formData.categoryId),
    subcategoryId: toNumberOrNull(formData.subcategoryId),
    attributeId: toNumberOrNull(formData.attributeId),
    material: toNumberOrNull(formData.material),
    active: formData.active,
    variants: variants.map((variant) => {
      const selectedValue = attributeValues.find(
        (v) => String(v.id) === String(variant.attributeValue),
      );

      return {
        attributeValueId: toNumberOrNull(variant.attributeValue),
        attributeValue: selectedValue?.name ?? "",
        color: variant.color,
        stockQuantity: toNumberOrNull(variant.stockQuantity),
        price: toNumberOrNull(variant.price),
        offerPrice: toNumberOrNull(variant.offerPrice),
        discount: toNumberOrNull(variant.discount) ?? 0,
        images: variant.images
          .filter((img) => img.publicId)
          .map(({ imgUrl, publicId, isPrimary, sortOrder }) => ({
            imgUrl,
            publicId,
            isPrimary,
            sortOrder,
          })),
      };
    }),
  };
}

export default function useAddProductForm() {
  const [categories, setCategories] = useState([]);
  const [attributes, setAttributes] = useState([]);
  const [materials, setMaterials] = useState([]);
  const [genders, setGenders] = useState([]);
  const [colors, setColors] = useState([]);
  const [features, setFeatures] = useState([]);

  const [formData, setFormData] = useState(createInitialForm);
  const [loadingOptions, setLoadingOptions] = useState(true);
  const [optionsError, setOptionsError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitSuccess, setSubmitSuccess] = useState("");

  // latest formData-va unmount cleanup-la use panna
  const formRef = useRef(formData);
  formRef.current = formData;

  useEffect(() => {
    async function fetchOptions() {
      try {
        const result = await getOptions();
        // getOptions response.data return pannina result.data undefined aagum,
        // so rendu shape-um handle aagum
        const data = result?.data ?? result;

        setCategories(
          (data.categories || []).map((c) => ({
            id: c.categoryId,
            name: c.categoryName,
            subcategories: (c.subCatList || []).map((s) => ({
              id: s.subcategoryId,
              name: s.subcategoryName,
            })),
          })),
        );
        setMaterials(
          (data.material || []).map((m) => ({
            id: m.materialId,
            name: m.materialName,
          })),
        );
        setGenders(
          (data.gender || []).map((g) => ({ id: g.genderId, name: g.gender })),
        );
        setColors(
          (data.color || []).map((c) => ({
            id: c.colorId,
            name: c.name,
            hex: c.hexCode,
          })),
        );
        // Attribute type + adhoda nested values
        // (backend field names verae-na inga mattum maathunga)
        setAttributes(
          (data.attributes || []).map((a) => ({
            id: a.attributeTypeId,
            name: a.attributeName,
            values: [...(a.attributeValue || [])]
              .sort((x, y) => x.sortOrder - y.sortOrder)
              .map((v) => ({
                id: v.attributeValueId,
                name: v.label,
              })),
          })),
        );
        setFeatures(
          (data.feature || []).map((f) => {
            const label = f.featureName ?? f.name ?? f.label ?? String(f);
            const value = f.featureId ?? f.id ?? f.value ?? label;
            return {
              value,
              label,
              icon: FEATURE_ICONS[String(label).toUpperCase()] || IconTag,
            };
          }),
        );
      } catch (error) {
        console.log("Error fetching options:", error);
        setOptionsError("Options load aagala, page refresh pannunga");
      } finally {
        setLoadingOptions(false);
      }
    }
    fetchOptions();
  }, []);

  // Unmount aagumbodhu meedhi irukkura blob URLs free pannu
  useEffect(() => {
    return () => {
      formRef.current.variants.forEach((v) =>
        v.images.forEach((img) => revokePreview(img.imgUrl)),
      );
    };
  }, []);

  // Selected category-oda subcategories mattum
  const subcategories = useMemo(() => {
    const selected = categories.find(
      (c) => String(c.id) === String(formData.categoryId),
    );
    return selected?.subcategories || [];
  }, [categories, formData.categoryId]);

  // Selected attribute type-oda values mattum
  const attributeValues = useMemo(() => {
    const selected = attributes.find(
      (a) => String(a.id) === String(formData.attributeId),
    );
    return selected?.values || [];
  }, [attributes, formData.attributeId]);

  // ============================================================
  // BASIC FORM CHANGE
  // ============================================================

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
      // category maathina subcategory reset
      ...(name === "categoryId" ? { subcategoryId: "" } : {}),
      // attribute type maathina ellaa variants-oda attribute value reset
      ...(name === "attributeId"
        ? {
            variants: prev.variants.map((v) => ({ ...v, attributeValue: "" })),
          }
        : {}),
    }));
  }

  function toggleActive() {
    setFormData((prev) => ({ ...prev, active: !prev.active }));
  }

  function selectFeatured(value) {
    setFormData((prev) => ({
      ...prev,
      featured: prev.featured === value ? "" : value, // marubadiyum click = unselect
    }));
  }

  // ============================================================
  // VARIANTS
  // ============================================================

  function handleVariantChange(variantIndex, e) {
    const { name, value } = e.target;

    setFormData((prev) => {
      const current = prev.variants[variantIndex];
      if (!current) return prev;

      let next = { ...current, [name]: value };

      if (name === "price") {
        if (value !== "" && Number(value) < 0) next.price = "0";
        next.offerPrice = calcOffer(next.price, next.discount);
      } else if (name === "discount") {
        const d =
          value === ""
            ? ""
            : Math.min(MAX_DISCOUNT, Math.max(0, Number(value) || 0));
        next.discount = d;
        next.offerPrice = calcOffer(next.price, d);
      } else if (name === "offerPrice") {
        if (value !== "" && Number(value) < 0) next.offerPrice = "0";
        const p = Number(next.price);
        if (p > 0 && Number(next.offerPrice) > p) next.offerPrice = String(p);
        next.discount = calcDiscount(next.price, next.offerPrice);
      } else if (name === "stockQuantity") {
        if (value !== "" && Number(value) < 0) next.stockQuantity = "0";
      }

      const updatedVariants = [...prev.variants];
      updatedVariants[variantIndex] = next;
      return { ...prev, variants: updatedVariants };
    });
  }

  function addVariant() {
    setFormData((prev) => ({
      ...prev,
      variants: [...prev.variants, emptyVariant()],
    }));
  }

  function removeVariant(variantIndex) {
    if (formData.variants.length === 1) return; // minimum 1 variant

    // side effect updater-ku veliya (StrictMode safe)
    formData.variants[variantIndex].images.forEach((img) =>
      revokePreview(img.imgUrl),
    );

    setFormData((prev) => ({
      ...prev,
      variants: prev.variants.filter((_, index) => index !== variantIndex),
    }));
  }

  // ============================================================
  // IMAGE SELECT (local preview mattum)
  // ============================================================

  function updateImage(variantIndex, imageIndex, changes) {
    setFormData((prev) => ({
      ...prev,
      variants: prev.variants.map((variant, vi) =>
        vi !== variantIndex
          ? variant
          : {
              ...variant,
              images: variant.images.map((img, ii) =>
                ii !== imageIndex ? img : { ...img, ...changes },
              ),
            },
      ),
    }));
  }

  function handleImageUpload(e, variantIndex, imageIndex) {
    const file = e.target.files[0];
    e.target.value = ""; // same file marubadiyum select panna onChange fire aagum

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setSubmitError("Image file mattum select pannunga");
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      setSubmitError("Image size 10 MB ku keezha irukkanum");
      return;
    }

    setSubmitError("");
    setSubmitSuccess("");

    revokePreview(formData.variants[variantIndex].images[imageIndex].imgUrl);

    updateImage(variantIndex, imageIndex, {
      imgUrl: URL.createObjectURL(file),
      publicId: "", // pudhu file select panna pazhaya upload invalid
      file,
    });
  }

  // ============================================================
  // SUBMIT: step 1 upload pending images, step 2 add product
  // ============================================================

  async function uploadPendingImages(variants) {
    const jobs = [];
    variants.forEach((variant, vi) =>
      variant.images.forEach((img, ii) => {
        if (img.file) jobs.push({ vi, ii, file: img.file, oldUrl: img.imgUrl });
      }),
    );

    if (jobs.length === 0) return variants;

    const results = await Promise.allSettled(
      jobs.map((job) => uploadImage(job.file)),
    );

    const uploaded = [];
    let failed = false;

    results.forEach((result, idx) => {
      if (result.status !== "fulfilled" || !result.value?.url) {
        failed = true;
        return;
      }
      const job = jobs[idx];
      revokePreview(job.oldUrl);
      uploaded.push({
        vi: job.vi,
        ii: job.ii,
        file: job.file,
        url: result.value.url,
        publicId: result.value.publicId,
      });
    });

    // Success aanavai mattum state-la merge (user edits overwrite aagaadhu)
    setFormData((prev) => ({
      ...prev,
      variants: applyUploads(prev.variants, uploaded),
    }));

    if (failed) throw new Error("Image upload failed");

    return applyUploads(variants, uploaded);
  }

  function validate() {
    if (!formData.name.trim()) return "Product name venum";
    if (!formData.categoryId) return "Category select pannunga";
    if (subcategories.length > 0 && !formData.subcategoryId)
      return "Subcategory select pannunga";

    for (let i = 0; i < formData.variants.length; i++) {
      const v = formData.variants[i];
      const n = i + 1;
      if (
        formData.attributeId &&
        attributeValues.length > 0 &&
        !v.attributeValue
      )
        return `Variant ${n}: attribute value select pannunga`;
      if (!(Number(v.price) > 0)) return `Variant ${n}: price venum`;
      if (v.stockQuantity === "" || Number(v.stockQuantity) < 0)
        return `Variant ${n}: stock quantity venum`;
      if (v.offerPrice !== "" && Number(v.offerPrice) > Number(v.price))
        return `Variant ${n}: offer price, price vida adhigam aagakoodadhu`;
      if (!v.images.some((img) => img.isPrimary && img.imgUrl))
        return `Variant ${n}: primary image venum`;
    }
    return "";
  }

  function buildPayload(formData, variants, attributeValues, colors) {
    return {
      // parent: AddProductRequest-oda match
      name: formData.name.trim(),
      description: formData.description.trim(),
      featured: toNumberOrNull(formData.featured),
      gender: toNumberOrNull(formData.gender),
      categoryId: toNumberOrNull(formData.categoryId),
      subcategoryId: toNumberOrNull(formData.subcategoryId),
      attributeId: toNumberOrNull(formData.attributeId),
      material: toNumberOrNull(formData.material),
      active: formData.active,

      // variants: VariantRequest DTO paathu confirm pannanum
      variants: variants.map((variant) => {
        const color = colors.find((c) => c.name === variant.color);

        return {
          attributeValue: toNumberOrNull(variant.attributeValue), // id
          color: color?.id ?? null, // id
          stockQuantity: toNumberOrNull(variant.stockQuantity),
          price: toNumberOrNull(variant.price),
          offerPrice: toNumberOrNull(variant.offerPrice),
          discount: toNumberOrNull(variant.discount) ?? 0,
          images: variant.images
            .filter((img) => img.publicId)
            .map(({ imgUrl, publicId, isPrimary, sortOrder }) => ({
              imgUrl,
              publicId,
              isPrimary,
              sortOrder,
            })),
        };
      }),
    };
  }

  async function handleSubmit(e) {
    e?.preventDefault();
    if (submitting) return;

    const validationError = validate();
    if (validationError) {
      setSubmitError(validationError);
      setSubmitSuccess("");
      return;
    }

    setSubmitting(true);
    setSubmitError("");
    setSubmitSuccess("");

    let step = "upload";

    try {
      const variants = await uploadPendingImages(formData.variants);

      step = "save";
      const payload = buildPayload(formData, variants, attributeValues, colors);
      console.log("Add product payload:", JSON.stringify(payload, null, 2));
      await addProduct(payload);
      setFormData(createInitialForm());
      setSubmitSuccess("Product successfully add aachu");
    } catch (error) {
      console.log(`Submit failed at ${step}:`, error);
      setSubmitError(
        step === "upload"
          ? "Image upload fail aachu, marubadiyum submit pannunga"
          : "Product add fail aachu, marubadiyum submit pannunga",
      );
    } finally {
      setSubmitting(false);
    }
  }

  // ============================================================
  // FILE INPUT REFS (variant id vachu, remove panna mismatch aagaadhu)
  // ============================================================

  const fileInputRefs = useRef({});

  function getFileInputRef(variantId, imageIndex) {
    const key = `${variantId}-${imageIndex}`;

    if (!fileInputRefs.current[key]) {
      fileInputRefs.current[key] = { current: null };
    }

    return fileInputRefs.current[key];
  }

  return {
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
  };
}
