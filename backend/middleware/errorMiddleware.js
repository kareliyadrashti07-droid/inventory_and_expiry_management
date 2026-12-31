
const errorMiddleware = (err, req, res, next) => {
  console.error("Backend Error:", err.message);

  const statusCode = res.statusCode && res.statusCode !== 200
    ? res.statusCode
    : err.statusCode || 500;

  res.status(statusCode).json({
    success: false,
    message: err.message || "Internal Server Error"
  });
};

module.exports = errorMiddleware;
