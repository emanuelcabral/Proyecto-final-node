import { AuthService } from "../services/auth.service.js";

export class AuthController {
  static async login(req, res, next) {
    try {
      const { email, password } = req.body;
      const token = AuthService.login(email, password);
      return res.status(200).json({ token });
    } catch (error) {
      next(error);
    }
  }
}