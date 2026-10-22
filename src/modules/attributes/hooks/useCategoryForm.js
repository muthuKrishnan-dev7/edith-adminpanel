import { useEffect, useState } from "react";
import {
  addSubCategory,
  deleteSubcategory,
  getCategories,
  getCategoriesandSubcategory,
} from "../api/CategoryApi";

export default function useCategoryForm() {
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isCategoriesLoading, setIsCategoriesLoading] = useState(false);

  const [formData, setFormData] = useState({
    categoryId: "",
    subcategoryName: "",
  });

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setIsCategoriesLoading(true);
        const response = await getCategories();
        setCategories(response.data);
      } catch (error) {
        console.error("Failed to fetch categories:", error);
      } finally {
        setIsCategoriesLoading(false);
      }
    };

    fetchCategories();
  }, []);

  useEffect(() => {
    const fetchCategories2 = async () => {
      try {
        const response2 = await getCategoriesandSubcategory();
        setCategoryAndSubcategory(response2.data);
      } catch (error) {
        console.error("Failed to fetch categories:", error);
      }
    };

    fetchCategories2();
  }, []);

  const [categoryAndsubcategory, setCategoryAndSubcategory] = useState([]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value.toUpperCase(),
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const payload = {
      ...formData,
      categoryId: Number(formData.categoryId),
    };

    try {
      setIsLoading(true);
      const response = await addSubCategory(payload);
      alert(response.data.message);
    } catch (error) {
      console.error("Failed to add subcategory: ", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      const response = await deleteSubcategory(id);
      alert(response.data.message);
    } catch (error) {
      console.error("Failed to delete color:", error);
    }
  };

  return {
    categories,
    categoryAndsubcategory,
    formData,
    isLoading,
    isCategoriesLoading,
    handleChange,
    handleSubmit,
    handleDelete,
  };
}
