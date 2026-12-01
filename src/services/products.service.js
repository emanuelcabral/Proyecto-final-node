import { ProductModel } from "../models/product.model.js";

export class ProductsService {
  static async getAllProducts() {
    return await ProductModel.findAll();
  }

  static async getProductById(id) {
    return await ProductModel.findById(id);
  }

  static async createProduct(payload) {
    const { name, price, stock, category } = payload;

    if (!name || typeof name !== "string" || price === undefined || Number.isNaN(Number(price))) {
      const error = new Error("Datos de producto inválidos: se requiere 'name' y un 'price' numérico.");
      error.statusCode = 400;
      throw error;
    }

    const newProduct = {
      name: name.trim(),
      price: Number(price),
      stock: stock !== undefined ? Number(stock) : 0,
      category: category ? String(category).trim() : "general",
    };

    return await ProductModel.create(newProduct);
  }

  static async deleteProduct(id) {
    return await ProductModel.deleteById(id);
  }
}