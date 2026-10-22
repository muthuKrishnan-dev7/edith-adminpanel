import { Navigate } from "react-router-dom";
import {
  IconEye,
  IconEyeOff,
  IconUserPlus,
  IconArrowRight,
} from "@tabler/icons-react";
import useRegisterForm from "../hooks/useRegisterForm";

const TEXT_FIELDS = [
  {
    id: "name",
    label: "Name",
    type: "text",
    placeholder: "Enter your full name",
    autoComplete: "name",
  },
  {
    id: "email",
    label: "Email",
    type: "email",
    placeholder: "Enter your email address",
    autoComplete: "email",
  },
  {
    id: "phone",
    label: "Phone",
    type: "tel",
    placeholder: "Enter your 10-digit mobile number",
    autoComplete: "tel-national",
    inputMode: "numeric",
    maxLength: 10,
  },
];

const inputClassName = (hasError, extra = "") =>
  `h-12 w-full rounded-xl border bg-white px-4 ${extra} text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:ring-4 ${
    hasError
      ? "border-red-400 focus:border-red-500 focus:ring-red-500/10"
      : "border-slate-300 focus:border-slate-900 focus:ring-slate-900/10"
  }`;

export default function RegisterForm() {
  const {
    formData,
    errors,
    showPassword,
    isLoading,
    isAuthenticated,
    isRegistered,
    handleChange,
    handleSubmit,
    togglePassword,
    handleLogin,
  } = useRegisterForm();

  if (isAuthenticated && !isRegistered) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-8 sm:px-6">
      <section className="w-full max-w-md">
        {/* Register Card */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          {/* Header */}
          <div className="px-6 pb-6 pt-8 text-center sm:px-8 sm:pt-10">
            <div className="mx-auto mb-2 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-900 text-white shadow-sm">
              <IconUserPlus size={27} stroke={1.8} />
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Create your account
            </h1>

            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
              Register first, then set up your store in the next step.
            </p>
          </div>

          {/* Form Section */}
          <div className="px-6 pb-7 sm:px-8 sm:pb-8">
            {/* General Error */}
            {errors.general && (
              <div
                role="alert"
                className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium leading-5 text-red-600"
              >
                {errors.general}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Name, Email, Phone */}
              {TEXT_FIELDS.map((field) => (
                <div key={field.id}>
                  <label
                    htmlFor={field.id}
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    {field.label}
                  </label>

                  <input
                    id={field.id}
                    name={field.id}
                    type={field.type}
                    value={formData[field.id]}
                    onChange={handleChange}
                    placeholder={field.placeholder}
                    autoComplete={field.autoComplete}
                    inputMode={field.inputMode}
                    maxLength={field.maxLength}
                    aria-invalid={Boolean(errors[field.id])}
                    aria-describedby={
                      errors[field.id] ? `${field.id}-error` : undefined
                    }
                    className={inputClassName(Boolean(errors[field.id]))}
                  />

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

              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Password
                </label>

                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Create a password (min 8 characters)"
                    autoComplete="new-password"
                    aria-invalid={Boolean(errors.password)}
                    aria-describedby={
                      errors.password ? "password-error" : undefined
                    }
                    className={inputClassName(
                      Boolean(errors.password),
                      "pr-12",
                    )}
                  />

                  <button
                    type="button"
                    onClick={togglePassword}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-900/20"
                  >
                    {showPassword ? (
                      <IconEyeOff size={20} stroke={1.8} />
                    ) : (
                      <IconEye size={20} stroke={1.8} />
                    )}
                  </button>
                </div>

                {errors.password && (
                  <p
                    id="password-error"
                    role="alert"
                    className="mt-2 text-xs font-medium text-red-500"
                  >
                    {errors.password}
                  </p>
                )}
              </div>

              {/* Register Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 focus:outline-none focus:ring-4 focus:ring-slate-900/15 active:bg-slate-950 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isLoading ? (
                  <>
                    <span
                      aria-hidden="true"
                      className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"
                    />
                    Creating account...
                  </>
                ) : (
                  "Register"
                )}
              </button>
            </form>

            {/* Back to Login */}
            <div className="mt-5 flex justify-center items-center border-t border-slate-100 pt-2 text-center">
              <p className="text-sm text-slate-500">Already have an account</p>

              <button
                type="button"
                onClick={handleLogin}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg px-1 text-sm font-semibold text-slate-900 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-900/20"
              >
                Login here
                <IconArrowRight size={16} stroke={2} />
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <p className="mt-6 text-center text-xs text-slate-400">
          Your store setup starts right after registration
        </p>
      </section>
    </main>
  );
}
