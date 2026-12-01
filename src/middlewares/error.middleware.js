export function notFoundHandler(req, res, next) {
  res.status(404).json({
    error: "Ruta no encontrada",
    path: req.originalUrl,
  });
}

export function errorHandler(err, req, res, next) {
  console.error("Error capturado:", err);

  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "JSON mal formado en el cuerpo de la petición." });
  }

  const statusCode = err.statusCode || 500;
  const message =
    statusCode === 500
      ? "Error interno del servidor o fallo al comunicarse con el servicio externo."
      : err.message;

  res.status(statusCode).json({ error: message });
}