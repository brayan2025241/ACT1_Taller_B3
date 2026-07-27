import { Product, ProductCategory, ProductStatus } from "../models/ProductModel";

export const products: Product[] = [
  {
    id: 1,
    name: "Monitor 24 inch",
    price: 350,
    stock: 15,
    category: ProductCategory.TECHNOLOGY,
    status: ProductStatus.ACTIVE,
  },
  {
    id: 2,
    name: "mouse inalambrico",
    price: 0,
    stock: 10,
    category: ProductCategory.HOME,
    status: ProductStatus.INACTIVE,
  },
  {
    id: 3,
    name: "Laptop Gamer",
    price: 250,
    stock: 0,
    category: ProductCategory.CLOTHING,
    status: ProductStatus.ACTIVE,
  },
];
