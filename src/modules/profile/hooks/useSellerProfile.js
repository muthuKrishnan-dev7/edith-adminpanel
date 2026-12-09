import { useCallback, useEffect, useRef, useState } from "react";
import { getSellerProfile, updateSellerProfile } from "../api/profileApi";

const errorText = (err, fallback) =>
  err?.response?.data?.message || err?.message || fallback;

// role string-aa vandhalum object-aa vandhalum handle pannum
const roleText = (r) =>
  (r && typeof r === "object" ? (r.role ?? r.name) : r) ?? "";

// Load fail aanalum form render aaganum, so empty default
const EMPTY_PROFILE = {
  name: "",
  email: "",
  phone: "",
  verified: false,
  role: "",
  createdAt: "",
  updatedAt: "",
};

const mapProfile = (d) => ({
  name: d.name ?? "",
  email: d.email ?? "",
  phone: d.phone ?? "",
  verified: Boolean(d.verified),
  role: roleText(d.role),
  createdAt: d.createdAt ?? d.created_at ?? "",
  updatedAt: d.updatedAt ?? d.updated_at ?? "",
});

export default function useSellerProfile() {
  const [profile, setProfile] = useState(EMPTY_PROFILE); // server data
  const [name, setName] = useState(""); // editable field
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const originalName = useRef("");

  const load = useCallback(async () => {
    setLoadError("");
    try {
      const res = await getSellerProfile();
      const mapped = mapProfile(res.data);
      setProfile(mapped);
      setName(mapped.name);
      originalName.current = mapped.name;
    } catch (err) {
      setLoadError(errorText(err, "Could not load profile details."));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const canEdit = !loadError; // data varalana edit panna vidaadhu
  const hasChanges = name.trim() !== originalName.current.trim();

  const clearMessages = () => {
    setError("");
    setSuccess("");
  };

  const handleNameChange = (e) => {
    clearMessages();
    setName(e.target.value);
  };

  const startEdit = () => {
    clearMessages();
    setIsEditing(true);
  };

  const clearChanges = () => {
    clearMessages();
    setName(originalName.current);
    setIsEditing(false);
  };

  const submit = async (e) => {
    e.preventDefault();
    clearMessages();

    if (!name.trim()) return setError("Name is required.");
    if (!hasChanges) return setError("No changes to save.");

    setSaving(true);
    try {
      await updateSellerProfile({ name: name.trim() });
      await load(); // updatedAt fresh-aa varum
      setIsEditing(false);
      setSuccess("Profile updated.");
    } catch (err) {
      setError(errorText(err, "Could not update profile."));
    } finally {
      setSaving(false);
    }
  };

  return {
    profile,
    name,
    loading,
    loadError,
    canEdit,
    isEditing,
    saving,
    hasChanges,
    error,
    success,
    handleNameChange,
    startEdit,
    clearChanges,
    submit,
    retry: load,
  };
}
