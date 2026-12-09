import { useState, useEffect } from "react";
import UploadMedia from "../api/UploadMedia";
import GetMedia from "../api/GetMedia";

// Unga backend URL-ku maathikonga
const API_URL = "http://localhost:8080/api/store/media";
const SLOT_NUMBERS = [1, 2, 3, 4];

// Unga login token epdi store panreenga-nu paathu idhai maathunga
function authHeaders() {
  return { Authorization: "Bearer " + localStorage.getItem("token") };
}

export default function UseManageMedia(placement, allowedTypes, maxSizeMB) {
  const [saved, setSaved] = useState([]); // server-la irukkura media
  const [pending, setPending] = useState({}); // submit pannala-na select panna files { 1: {file, preview} }
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Page open aagumpodhu server-la irukkura media-vai fetch pannum
  useEffect(() => {
    async function loadSaved() {
      try {
        const res = await GetMedia(placement);
        setSaved(res.data);
      } catch (e) {
        setError("Could not load media.");
      }
    }
    loadSaved();
  }, [placement]);

  // 4 slots-um ready pannurom: pending irundha adhu, illana saved, illana empty
  const slots = SLOT_NUMBERS.map((n) => {
    const newItem = pending[n];
    const oldItem = saved.find((m) => m.sortOrder === n);
    if (newItem) return { slot: n, url: newItem.preview, isNew: true };
    if (oldItem) return { slot: n, url: oldItem.url, isNew: false };
    return { slot: n, url: null, isNew: false };
  });

  // File select pannumpodhu type & size check
  function pickFile(slot, file) {
    if (!allowedTypes.includes(file.type)) {
      setError("This file type is not allowed.");
      return;
    }
    if (file.size > maxSizeMB * 1024 * 1024) {
      setError("File must be " + maxSizeMB + " MB or less.");
      return;
    }
    setError("");
    setPending({
      ...pending,
      [slot]: { file: file, preview: URL.createObjectURL(file) },
    });
  }

  // 1,2,3,4 order-la fill aagirukkanum. Naduvula empty irundha gap.
  function hasGap() {
    let foundEmpty = false;
    for (const s of slots) {
      if (!s.url) foundEmpty = true;
      else if (foundEmpty) return true;
    }
    return false;
  }

  function startEdit() {
    setIsEditing(true);
    setError("");
  }

  function cancelEdit() {
    setPending({});
    setIsEditing(false);
    setError("");
  }

  async function submit() {
    if (Object.keys(pending).length === 0) {
      setError("Please select at least one file.");
      return;
    }
    if (hasGap()) {
      setError("Fill the slots in order: 1, then 2, then 3, then 4.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      // Server oru request-ku oru file thaan edukkum, adhunaala oru oru-va upload
      for (const slot of Object.keys(pending)) {
        const formData = new FormData();
        formData.append("file", pending[slot].file);
        formData.append("placement", placement);
        formData.append("sortOrder", slot);

        const res = await UploadMedia(formData);
        const data = res.data; // { id, placement, mediaType, title, url, sortOrder }

        // Response-ai saved list-la update pannu
        setSaved((prev) => [
          ...prev.filter((m) => m.sortOrder !== data.sortOrder),
          data,
        ]);
        // Upload aana slot-ai pending-la irundhu eduthuru
        setPending((prev) => {
          const copy = { ...prev };
          delete copy[slot];
          return copy;
        });
      }
      setIsEditing(false);
    } catch (e) {
      // Axios-la server message e.response.data-la irukkum
      setError(
        e.response?.data?.message ||
          e.response?.data?.error ||
          "Upload failed.",
      );
    } finally {
      setLoading(false);
    }
  }

  return {
    slots,
    isEditing,
    loading,
    error,
    pickFile,
    startEdit,
    cancelEdit,
    submit,
  };
}
