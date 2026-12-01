import { ProductsService } from "../services/products.service.js";

export class ProductsController {
  static async getAll(req, res, next) {
    try {
      const products = await ProductsService.getAllProducts();
      return res.status(200).json(products);
    } catch (error) {
      next(error);
    }
  }

  static async getById(req, res, next) {
    try {
      const { id } = req.params;
      const product = await ProductsService.getProductById(id);
      if (!product) {
        return res.status(404).json({ error: `Producto con id '${id}' no encontrado.` });
      }
      return res.status(200).json(product);
    } catch (error) {
      next(error);
    }
  }

  static async create(req, res, next) {
    try {
      const created = await ProductsService.createProduct(req.body);
      return res.status(201).json(created);
    } catch (error) {
      next(error);
    }
  }

  static async remove(req, res, next) {
    try {
      const { id } = req.params;
      const deleted = await ProductsService.deleteProduct(id);
      if (!deleted) {
        return res.status(404).json({ error: `Producto con id '${id}' no encontrado.` });
      }
      return res.status(200).json({ message: `Producto '${id}' eliminado correctamente.` });
    } catch (error) {
      next(error);
    }
  }
}