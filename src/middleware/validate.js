const ApiResponse = require("../utils/ApiResponse");

const validate = (schema) => (req, res, next) => {
  try {
    schema.parse(req.body);
    next();
  } catch (err) {
    console.log(err);
    return res
      .status(400)
      .json(new ApiResponse(400, null, "Validation failed"));
  }
};

module.exports = validate;
