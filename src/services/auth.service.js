import jwt from "jsonwebtoken";

export class AuthService {
  static login(email, password) {
    if (!email || !password) {
      const error = new Error("Debe enviar email y password.");
      error.statusCode = 400;
      throw error;
    }

    const validEmail = process.env.ADMIN_EMAIL;
    const validPassword = process.env.ADMIN_PASSWORD;

    if (email !== validEmail || password !== validPassword) {
      const error = new Error("Credenciales inválidas.");
      error.statusCode = 401;
      throw error;
    }

    const token = jwt.sign(
      { email, role: "admin" },
      process.env.JWT_SECRET,
      { expiresIn: "2h" }
    );

    return token;
  }
}