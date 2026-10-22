import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { register } from "../api/registerApi";
import { AuthContext } from "../../../context/AuthContext";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[6-9]\d{9}$/;

export default function useRegisterForm() {
  const navigate = useNavigate();

  const { isAuthenticated, authenticated } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isRegistered, setIsRegistered] = useState(false);

  const handleChange = (event) => {
    const { name } = event.target;
    let { value } = event.target;

    // phone field accepts digits only
    if (name === "phone") {
      value = value.replace(/\D/g, "");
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

    if (!formData.name.trim()) {
      newErrors.name = "Name is required.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!EMAIL_REGEX.test(formData.email.trim())) {
      newErrors.email = "Enter a valid email address.";
    }

    if (!formData.phone) {
      newErrors.phone = "Phone number is required.";
    } else if (!PHONE_REGEX.test(formData.phone)) {
      newErrors.phone = "Enter a valid 10-digit mobile number.";
    }

    if (!formData.password) {
      newErrors.password = "Password is required.";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters.";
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
      const data = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone,
        password: formData.password,
      };

      const response = await register(data);

      // Backend sets the JWT cookie on register, so the user is logged in.
      // isRegistered stops the page's "already logged in" redirect from
      // sending the user to the dashboard before the store setup page.
      setIsRegistered(true);
      localStorage.setItem("isLoggedIn", "true");
      authenticated();
      navigate("/admin/createstore", { replace: true });
    } catch (error) {
      console.error("Registration failed: ", error);
      setErrors({
        general:
          error.response?.data?.message ||
          "Registration failed. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const togglePassword = () => {
    setShowPassword((previous) => !previous);
  };

  const handleLogin = () => {
    navigate("/admin/login", { replace: false });
  };

  return {
    // state
    formData,
    errors,
    showPassword,
    isLoading,
    isAuthenticated,
    isRegistered,

    // handlers
    handleChange,
    handleSubmit,
    togglePassword,
    handleLogin,
  };
}
