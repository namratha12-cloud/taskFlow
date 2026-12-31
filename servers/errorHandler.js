export function notFound(req, res, next) {
  next({ message: `Route ${req.originalUrl} not found`, statusCode: 404 });
}

export function errorHandler(err, req, res, next) {
  let statusCode = err.statusCode || 500;
  let message = err.message || "Server error";
  if (err.name === "ValidationError") {
    statusCode = 400;
    message = Object.values(err.errors).map((item) => item.message).join(", ");
  }
  if (err.code === 11000) {
    statusCode = 409;
    message = "An account with this email already exists";
  }
  if (err.name === "CastError") {
    statusCode = 400;
    message = "Invalid resource identifier";
  }
  if (process.env.NODE_ENV !== "test") console.error(err);
  res.status(statusCode).json({ success: false, message });
}
