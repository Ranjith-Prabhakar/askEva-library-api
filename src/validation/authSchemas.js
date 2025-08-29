const { z } = require("zod");

exports.registerSchema = z.object({
  username: z
    .string()
    .min(3, "Username must be at least 3 characters long")
    .max(20, "Username must be at most 20 characters long")
    .trim(),

  email: z.string().email("Please provide a valid email address"),

  password: z.string().min(6, "Password must be at least 6 characters long"),
});

exports.loginSchema = z.object({
  email: z.string().email("Please provide a valid email address"),

  password: z.string().min(6, "Password must be at least 6 characters long"),
});
