import { useState } from "react";
import { useNavigate } from "react-router-dom";
// import { createStore, saveStoreDetails, saveStoreProfile } from "../api/storeApi";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[6-9]\d{9}$/;
const PIN_REGEX = /^\d{6}$/;
const GST_REGEX = /^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/;
const PAN_REGEX = /^[A-Z]{5}\d{4}[A-Z]$/;

// fields that accept digits only
const DIGIT_FIELDS = ["phone", "whatsapp", "pin_code"];

// fields that are always stored in uppercase
const UPPERCASE_FIELDS = ["gst", "pan"];

// required (*) fields with their error messages
const REQUIRED_FIELDS = {
  email: "Email is required.",
  phone: "Phone number is required.",
  whatsapp: "WhatsApp number is required.",
  addressLine1: "Address line 1 is required.",
  addressLine2: "Address line 2 is required.",
  city: "City is required.",
  district: "District is required.",
  pin_code: "Pin code is required.",
  state: "State is required.",
  country: "Country is required.",
};

const INITIAL_FORM_DATA = {
  // Store
  storeDomain: "",
  storeType: "",

  // Contact
  email: "",
  phone: "",
  whatsapp: "",

  // Address
  addressLine1: "",
  addressLine2: "",
  city: "",
  district: "",
  pin_code: "",
  state: "",
  country: "India",

  // Business / legal
  gst: "",
  pan: "",

  // Profile
  storeName: "",
  logoUrl: "",
  faviconUrl: "",
  primaryColor: "#0f172a",
  secondaryColor: "#64748b",
  accentColor: "#f59e0b",
  metaTitle: "",
  metaDescription: "",
  ogImageUrl: "",
  instagramUrl: "",
  whatsappUrl: "",
  facebookUrl: "",
  youtubeUrl: "",
};

export default function useCreateStoreForm() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (event) => {
    const { name } = event.target;
    let { value } = event.target;

    if (DIGIT_FIELDS.includes(name)) {
      value = value.replace(/\D/g, "");
    }

    if (UPPERCASE_FIELDS.includes(name)) {
      value = value.toUpperCase();
    }

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    if (errors[name] || errors.general) {
      setErrors((previous) => ({
        ...previous,
        [name]: "",
        general: "",
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    // required (*) fields
    Object.entries(REQUIRED_FIELDS).forEach(([field, message]) => {
      if (!formData[field].trim()) {
        newErrors[field] = message;
      }
    });

    // format checks, only when the field is filled
    if (formData.email.trim() && !EMAIL_REGEX.test(formData.email.trim())) {
      newErrors.email = "Enter a valid email address.";
    }

    if (formData.phone && !PHONE_REGEX.test(formData.phone)) {
      newErrors.phone = "Enter a valid 10-digit mobile number.";
    }

    if (formData.whatsapp && !PHONE_REGEX.test(formData.whatsapp)) {
      newErrors.whatsapp = "Enter a valid 10-digit WhatsApp number.";
    }

    if (formData.pin_code && !PIN_REGEX.test(formData.pin_code)) {
      newErrors.pin_code = "Enter a valid 6-digit pin code.";
    }

    // optional business fields
    if (formData.gst && !GST_REGEX.test(formData.gst)) {
      newErrors.gst = "Enter a valid 15-character GST number.";
    }

    if (formData.pan && !PAN_REGEX.test(formData.pan)) {
      newErrors.pan = "Enter a valid 10-character PAN number.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      setIsLoading(true);

      const storeData = {
        storeDomain: formData.storeDomain.trim(),
        storeType: formData.storeType ? Number(formData.storeType) : null,
      };

      const detailsData = {
        email: formData.email.trim(),
        phone: formData.phone,
        whatsapp: formData.whatsapp,
        addressLine1: formData.addressLine1.trim(),
        addressLine2: formData.addressLine2.trim(),
        city: formData.city.trim(),
        district: formData.district.trim(),
        pin_code: formData.pin_code,
        state: formData.state.trim(),
        country: formData.country.trim(),
        gst: formData.gst.trim(),
        pan: formData.pan.trim(),
      };

      const profileData = {
        storeName: formData.storeName.trim(),
        logoUrl: formData.logoUrl.trim(),
        faviconUrl: formData.faviconUrl.trim(),
        primaryColor: formData.primaryColor,
        secondaryColor: formData.secondaryColor,
        accentColor: formData.accentColor,
        metaTitle: formData.metaTitle.trim(),
        metaDescription: formData.metaDescription.trim(),
        ogImageUrl: formData.ogImageUrl.trim(),
        instagramUrl: formData.instagramUrl.trim(),
        whatsappUrl: formData.whatsappUrl.trim(),
        facebookUrl: formData.facebookUrl.trim(),
        youtubeUrl: formData.youtubeUrl.trim(),
      };

      // store has to exist before its details and profile are saved
      await createStore(storeData);
      await saveStoreDetails(detailsData);
      await saveStoreProfile(profileData);

      navigate("/admin/dashboard", { replace: true });
    } catch (error) {
      console.error("Store setup failed: ", error);
      setErrors({
        general:
          error.response?.data?.message ||
          "Store setup failed. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return {
    // state
    formData,
    errors,
    isLoading,

    // handlers
    handleChange,
    handleSubmit,
  };
}