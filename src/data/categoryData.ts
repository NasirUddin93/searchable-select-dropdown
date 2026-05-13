import type {
  Category,
  Subcategory,
  ChildCategory,
} from "../types/categoryTypes";

export const categories: Category[] = [
  {
    id: 1,
    name: "Electronics",
  },
  {
    id: 2,
    name: "Fashion",
  },
];

export const subcategories: Subcategory[] = [
  {
    id: 1,
    categoryId: 1,
    name: "Mobile",
  },
  {
    id: 2,
    categoryId: 1,
    name: "Laptop",
  },
  {
    id: 3,
    categoryId: 2,
    name: "Men",
  },
  {
    id: 4,
    categoryId: 2,
    name: "Women",
  },
];

export const childCategories: ChildCategory[] = [
  {
    id: 1,
    subcategoryId: 1,
    name: "Android",
  },
  {
    id: 2,
    subcategoryId: 1,
    name: "iPhone",
  },
  {
    id: 3,
    subcategoryId: 2,
    name: "Gaming Laptop",
  },
  {
    id: 4,
    subcategoryId: 2,
    name: "Business Laptop",
  },
  {
    id: 5,
    subcategoryId: 3,
    name: "Shirt",
  },
  {
    id: 6,
    subcategoryId: 4,
    name: "Sharee",
  },
];