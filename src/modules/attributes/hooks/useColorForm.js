import { useEffect, useState } from "react";
import { addColor, getColor, deleteColor } from "../api/ColorApi";

export default function useColorForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    colorName: "",
    hexCode: "#00000",
  });

  const [color, setColor] = useState([]);
  useEffect(() => {
    async function getColors() {
      try {
        const result = await getColor();
        const data = result?.data ?? result;
        setColor(Array.isArray(data) ? data : []);
        console.log(data);
      } catch (error) {
        console.log("Erron on getColor: ", error);
      }
    }
    getColors();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value.toUpperCase(),
    }));
  };

  const handleColorChange = (event) => {
    setFormData((prev) => ({
      ...prev,
      hexCode: event.target.value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      setIsLoading(true);
      const response = await addColor(formData);
      alert(response.data.message);
    } catch (error) {
      console.log("Failed to add Color: ", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (colorId) => {
    try {
      const response = await deleteColor(colorId);
      alert(response.data.message);
    } catch (error) {
      console.error("Failed to delete color:", error);
    }
  };

  return {
    isLoading,
    formData,
    color,
    handleChange,
    handleColorChange,
    handleSubmit,
    handleDelete,
  };
}
