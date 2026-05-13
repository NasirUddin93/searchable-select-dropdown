import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

import SearchableSelect from "./SearchableSelect";
import {
  categories,
  subcategories,
  childCategories,
} from "../data/categoryData";

type FormValues = {
  category: string;
  subcategory: string;
  childCategory: string;
};

const CategoryForm = () => {
  const {
    register,
    handleSubmit,
    watch,
    resetField,
    setValue,
  } = useForm<FormValues>();

  const [categorySearch, setCategorySearch] = useState("");
  const [subcategorySearch, setSubcategorySearch] = useState("");
  const [childCategorySearch, setChildCategorySearch] = useState("");

  const selectedCategory = watch("category");
  const selectedSubcategory = watch("subcategory");
  const selectedChildCategory = watch("childCategory");

  const selectedCategoryName =
    categories.find((category) => String(category.id) === selectedCategory)
      ?.name || "";
  const selectedSubcategoryName =
    subcategories.find((sub) => String(sub.id) === selectedSubcategory)
      ?.name || "";
  const selectedChildCategoryName =
    childCategories.find(
      (child) => String(child.id) === selectedChildCategory
    )?.name || "";

  const filteredSubcategories = subcategories.filter(
    (sub) => sub.categoryId === Number(selectedCategory)
  );

  const filteredChildCategories = childCategories.filter(
    (child) => child.subcategoryId === Number(selectedSubcategory)
  );

  useEffect(() => {
    resetField("subcategory");
    resetField("childCategory");
    setSubcategorySearch("");
    setChildCategorySearch("");
  }, [selectedCategory, resetField]);

  useEffect(() => {
    resetField("childCategory");
    setChildCategorySearch("");
  }, [selectedSubcategory, resetField]);

  const onSubmit = (data: FormValues) => {
    console.log("Submitted Data:", data);
  };

  const handleCategorySelect = (option: { id: number; name: string }) => {
    setValue("category", String(option.id), {
      shouldDirty: true,
      shouldValidate: true,
    });
    setCategorySearch("");
  };

  const handleSubcategorySelect = (option: { id: number; name: string }) => {
    setValue("subcategory", String(option.id), {
      shouldDirty: true,
      shouldValidate: true,
    });
    setSubcategorySearch("");
  };

  const handleChildCategorySelect = (option: { id: number; name: string }) => {
    setValue("childCategory", String(option.id), {
      shouldDirty: true,
      shouldValidate: true,
    });
    setChildCategorySearch("");
  };

  const clearCategory = () => {
    setValue("category", "", {
      shouldDirty: true,
      shouldValidate: true,
    });
    resetField("subcategory");
    resetField("childCategory");
    setCategorySearch("");
    setSubcategorySearch("");
    setChildCategorySearch("");
  };

  const clearSubcategory = () => {
    setValue("subcategory", "", {
      shouldDirty: true,
      shouldValidate: true,
    });
    resetField("childCategory");
    setSubcategorySearch("");
    setChildCategorySearch("");
  };

  const clearChildCategory = () => {
    setValue("childCategory", "", {
      shouldDirty: true,
      shouldValidate: true,
    });
    setChildCategorySearch("");
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 border rounded-lg shadow-md">
      <h1 className="text-2xl font-bold mb-6">Product Category Form</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <input type="hidden" {...register("category")} />
        <input type="hidden" {...register("subcategory")} />
        <input type="hidden" {...register("childCategory")} />

        <SearchableSelect
          label="Category"
          placeholder="Search category..."
          options={categories}
          value={selectedCategory}
          displayValue={selectedCategoryName}
          searchText={categorySearch}
          onSearchTextChange={setCategorySearch}
          onSelect={handleCategorySelect}
          onClear={clearCategory}
        />

        {selectedCategory && (
          <SearchableSelect
            label="Subcategory"
            placeholder="Search subcategory..."
            options={filteredSubcategories}
            value={selectedSubcategory}
            displayValue={selectedSubcategoryName}
            searchText={subcategorySearch}
            onSearchTextChange={setSubcategorySearch}
            onSelect={handleSubcategorySelect}
            onClear={clearSubcategory}
          />
        )}

        {selectedSubcategory && (
          <SearchableSelect
            label="Child Category"
            placeholder="Search child category..."
            options={filteredChildCategories}
            value={selectedChildCategory}
            displayValue={selectedChildCategoryName}
            searchText={childCategorySearch}
            onSearchTextChange={setChildCategorySearch}
            onSelect={handleChildCategorySelect}
            onClear={clearChildCategory}
          />
        )}

        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default CategoryForm;
