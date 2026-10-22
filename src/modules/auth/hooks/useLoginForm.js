import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../api/authApi";
import { AuthContext } from "../../../context/AuthContext";

export default function useLoginForm() {
  const navigate = useNavigate();

  const { isAuthenticated, authenticated } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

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

    if (!formData.username.trim()) {
      newErrors.username = "Username is required.";
    }

    if (!formData.password) {
      newErrors.password = "Password is required.";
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
      const result = await login(formData);
      alert(result.data.message);
      localStorage.setItem("isLoggedIn", "true");
      authenticated();
    } catch (error) {
      console.error("Login failed: ", error);
      setErrors({
        general: "Invalid username or password.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const togglePassword = () => {
    setShowPassword((previous) => !previous);
  };

  const handleForgotPassword = () => {
    console.log("reached the forgotpassword");
    navigate("/admin/forgotpassword", { replace: false });
  };

  const handleRegister = () => {
    console.log("reached the handlestorecreate");
    navigate("/admin/register", { replace: false });
  };

  return {
    // state
    formData,
    errors,
    showPassword,
    isLoading,
    isAuthenticated,

    // handlers
    handleChange,
    handleSubmit,
    togglePassword,
    handleForgotPassword,
    handleRegister,
  };
}
