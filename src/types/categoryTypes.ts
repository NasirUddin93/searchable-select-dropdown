export interface Category {
  id: number;
  name: string;
}

export interface Subcategory {
  id: number;
  categoryId: number;
  name: string;
}

export interface ChildCategory {
  id: number;
  subcategoryId: number;
  name: string;
}
