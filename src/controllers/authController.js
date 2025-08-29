const jwt = require("jsonwebtoken");
const User = require("../models/User");
const ApiResponse = require("../utils/ApiResponse");
const ApiError = require("../utils/ApiError");

exports.register = async (req, res, next) => {
  try {
    const { email } = req.body;
    const isExist = await User.findOne({ email });
    console.log(isExist);
    if (isExist) {
      return res
        .status(409)
        .json(
          new ApiResponse(409, null, "User already exists with this email")
        );
    } else {
      const user = await User.create(req.body);
      res
        .status(201)
        .json(new ApiResponse(201, user, "User registered successfully"));
    }
  } catch (err) {
    next(err);
  }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email }).select("+password");
    if (!user || !(await user.comparePassword(password))) {
      throw new ApiError(401, "Invalid credentials");
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN,
    });

    const userSafe = user.toObject();
    delete userSafe.password;

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 1000 * 60 * 60 * 24,
    });

    res.json(new ApiResponse(200, userSafe, "Login successful"));
  } catch (err) {
    next(err);
  }
};
