const ApiError = require("../utils/ApiError");

module.exports = (err, _req, res, _next) => {
  if (err instanceof ApiError) {
    return res
      .status(err.statusCode)
      .json({ status: "error", message: err.message });
  }
  console.error(err);
  res.status(500).json({ status: "error", message: "Internal Server Error" });
};
