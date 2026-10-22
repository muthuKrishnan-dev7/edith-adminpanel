import { IconBuildingStore } from "@tabler/icons-react";
import useCreateStoreForm from "../hooks/useCreateStoreForm";

// TODO: replace with the real store types from your backend
const STORE_TYPES = [
  { value: "1", label: "Retail" },
  { value: "2", label: "Wholesale" },
  { value: "3", label: "Services" },
];

// required fields are marked with required: true (the * in the request records)
const SECTIONS = [
  {
    title: "Store",
    description: "Your store domain and type.",
    fields: [
      {
        id: "storeDomain",
        label: "Store Domain",
        type: "text",
        placeholder: "e.g. mystore",
      },
      {
        id: "storeType",
        label: "Store Type",
        type: "select",
        placeholder: "Select store type",
        options: STORE_TYPES,
      },
    ],
  },
  {
    title: "Contact",
    description: "How customers can reach you.",
    fields: [
      {
        id: "email",
        label: "Email",
        type: "email",
        placeholder: "Enter store email address",
        autoComplete: "email",
        required: true,
      },
      {
        id: "phone",
        label: "Phone",
        type: "tel",
        placeholder: "Enter 10-digit mobile number",
        inputMode: "numeric",
        maxLength: 10,
        required: true,
      },
      {
        id: "whatsapp",
        label: "WhatsApp",
        type: "tel",
        placeholder: "Enter 10-digit WhatsApp number",
        inputMode: "numeric",
        maxLength: 10,
        required: true,
      },
    ],
  },
  {
    title: "Address",
    description: "Your store address proof details.",
    fields: [
      {
        id: "addressLine1",
        label: "Address Line 1",
        type: "text",
        placeholder: "Door no, street name",
        autoComplete: "address-line1",
        required: true,
      },
      {
        id: "addressLine2",
        label: "Address Line 2",
        type: "text",
        placeholder: "Area, landmark",
        autoComplete: "address-line2",
        required: true,
      },
      {
        id: "city",
        label: "City",
        type: "text",
        placeholder: "Enter city",
        autoComplete: "address-level2",
        required: true,
      },
      {
        id: "district",
        label: "District",
        type: "text",
        placeholder: "Enter district",
        required: true,
      },
      {
        id: "pin_code",
        label: "Pin Code",
        type: "text",
        placeholder: "Enter 6-digit pin code",
        autoComplete: "postal-code",
        inputMode: "numeric",
        maxLength: 6,
        required: true,
      },
      {
        id: "state",
        label: "State",
        type: "text",
        placeholder: "Enter state",
        autoComplete: "address-level1",
        required: true,
      },
      {
        id: "country",
        label: "Country",
        type: "text",
        placeholder: "Enter country",
        autoComplete: "country-name",
        required: true,
      },
    ],
  },
  {
    title: "Business Details",
    description: "GST and PAN details (optional).",
    fields: [
      {
        id: "gst",
        label: "GST Number",
        type: "text",
        placeholder: "Enter 15-character GST number",
        maxLength: 15,
      },
      {
        id: "pan",
        label: "PAN Number",
        type: "text",
        placeholder: "Enter 10-character PAN number",
        maxLength: 10,
      },
    ],
  },
  {
    title: "Store Profile",
    description: "Name and images shown on your storefront.",
    fields: [
      {
        id: "storeName",
        label: "Store Name",
        type: "text",
        placeholder: "Enter your store name",
      },
      {
        id: "logoUrl",
        label: "Logo URL",
        type: "url",
        placeholder: "https://example.com/logo.png",
      },
      {
        id: "faviconUrl",
        label: "Favicon URL",
        type: "url",
        placeholder: "https://example.com/favicon.ico",
      },
    ],
  },
  {
    title: "Brand Colors",
    description: "Colors used across your storefront.",
    fields: [
      { id: "primaryColor", label: "Primary Color", type: "color" },
      { id: "secondaryColor", label: "Secondary Color", type: "color" },
      { id: "accentColor", label: "Accent Color", type: "color" },
    ],
  },
  {
    title: "SEO",
    description: "How your store appears in search and shared links.",
    fields: [
      {
        id: "metaTitle",
        label: "Meta Title",
        type: "text",
        placeholder: "Title shown in search results",
      },
      {
        id: "ogImageUrl",
        label: "OG Image URL",
        type: "url",
        placeholder: "https://example.com/og-image.png",
      },
      {
        id: "metaDescription",
        label: "Meta Description",
        type: "textarea",
        placeholder: "Short description shown in search results",
        wide: true,
      },
    ],
  },
  {
    title: "Social Links",
    description: "Your store's social media pages.",
    fields: [
      {
        id: "instagramUrl",
        label: "Instagram",
        type: "url",
        placeholder: "https://instagram.com/yourstore",
      },
      {
        id: "whatsappUrl",
        label: "WhatsApp Link",
        type: "url",
        placeholder: "https://wa.me/91XXXXXXXXXX",
      },
      {
        id: "facebookUrl",
        label: "Facebook",
        type: "url",
        placeholder: "https://facebook.com/yourstore",
      },
      {
        id: "youtubeUrl",
        label: "YouTube",
        type: "url",
        placeholder: "https://youtube.com/@yourstore",
      },
    ],
  },
];

const inputClassName = (hasError, extra = "") =>
  `w-full rounded-xl border bg-white px-4 ${extra} text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:ring-4 ${
    hasError
      ? "border-red-400 focus:border-red-500 focus:ring-red-500/10"
      : "border-slate-300 focus:border-slate-900 focus:ring-slate-900/10"
  }`;

export default function CreateStoreForm() {
  const { formData, errors, isLoading, handleChange, handleSubmit } =
    useCreateStoreForm();

  const renderField = (field) => {
    const hasError = Boolean(errors[field.id]);

    const commonProps = {
      id: field.id,
      name: field.id,
      value: formData[field.id],
      onChange: handleChange,
      "aria-invalid": hasError,
      "aria-describedby": hasError ? `${field.id}-error` : undefined,
    };

    if (field.type === "select") {
      return (
        <select {...commonProps} className={inputClassName(hasError, "h-12")}>
          <option value="">{field.placeholder}</option>
          {field.options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      );
    }

    if (field.type === "textarea") {
      return (
        <textarea
          {...commonProps}
          rows={3}
          placeholder={field.placeholder}
          className={inputClassName(hasError, "py-3")}
        />
      );
    }

    if (field.type === "color") {
      return (
        <div className="flex h-12 items-center gap-3 rounded-xl border border-slate-300 bg-white px-3">
          <input
            {...commonProps}
            type="color"
            className="h-8 w-10 cursor-pointer rounded border-0 bg-transparent p-0"
          />
          <span className="text-sm uppercase text-slate-600">
            {formData[field.id]}
          </span>
        </div>
      );
    }

    return (
      <input
        {...commonProps}
        type={field.type}
        placeholder={field.placeholder}
        autoComplete={field.autoComplete}
        inputMode={field.inputMode}
        maxLength={field.maxLength}
        className={inputClassName(hasError, "h-12")}
      />
    );
  };

  return (
    <main className="min-h-screen w-full bg-slate-50 px-4 py-8 sm:px-6 lg:px-10">
      <section className="mx-auto w-full max-w-7xl">
        {/* Header */}
        <div className="mb-8 flex items-center gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-slate-900 text-white shadow-sm">
            <IconBuildingStore size={27} stroke={1.8} />
          </div>

          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Set up your store
            </h1>
            <p className="mt-1 text-sm leading-6 text-slate-500">
              Fill in your store details. Fields marked with * are required.
            </p>
          </div>
        </div>

        {/* General Error */}
        {errors.general && (
          <div
            role="alert"
            className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium leading-5 text-red-600"
          >
            {errors.general}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-6">
          {SECTIONS.map((section) => (
            <div
              key={section.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
            >
              <div className="mb-6">
                <h2 className="text-lg font-semibold text-slate-900">
                  {section.title}
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  {section.description}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {section.fields.map((field) => (
                  <div
                    key={field.id}
                    className={field.wide ? "md:col-span-2 lg:col-span-3" : ""}
                  >
                    <label
                      htmlFor={field.id}
                      className="mb-2 block text-sm font-semibold text-slate-700"
                    >
                      {field.label}
                      {field.required && (
                        <span className="ml-1 text-red-500">*</span>
                      )}
                    </label>

                    {renderField(field)}

                    {errors[field.id] && (
                      <p
                        id={`${field.id}-error`}
                        role="alert"
                        className="mt-2 text-xs font-medium text-red-500"
                      >
                        {errors[field.id]}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Submit Button */}
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isLoading}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-8 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 focus:outline-none focus:ring-4 focus:ring-slate-900/15 active:bg-slate-950 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {isLoading ? (
                <>
                  <span
                    aria-hidden="true"
                    className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"
                  />
                  Saving store...
                </>
              ) : (
                "Create Store"
              )}
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}
