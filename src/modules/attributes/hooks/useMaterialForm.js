import { useEffect, useState } from "react";
import { addMaterial, deleteMaterial, getMaterial } from "../api/MaterialApi";
import { AlarmCheck } from "lucide-react";

export default function useMaterialForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    materialName: "",
  });

  const [material, setMaterial] = useState([]);
  useEffect(() => {
    async function getMaterials() {
      try {
        const result = await getMaterial();
        const data = result?.data ?? result;
        setMaterial(Array.isArray(data) ? data : []);
        console.log(data);
      } catch (error) {
        console.log("Erron on getColor: ", error);
      }
    }
    getMaterials();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value.toUpperCase(),
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      setIsLoading(true);
      const response = await addMaterial(formData);
      alert(response.data.message);
    } catch (error) {
      console.log("Failed to add Material: ", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (materialId) => {
    try {
      const response = await deleteMaterial(materialId);
      alert(response.data.message);
    } catch (error) {
      console.log("Failed to Delete: ", error);
    }
  };

  return {
    isLoading,
    formData,
    material,
    handleChange,
    handleSubmit,
    handleDelete,
  };
}
