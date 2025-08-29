module.exports = (_req, res, _next) => {
  res.status(404).json({ status: "error", message: "Not Found" });
};
