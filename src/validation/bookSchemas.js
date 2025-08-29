const { z } = require("zod");

exports.bookSchema = z.object({
  title: z.string().min(1, "Title is required"),
  author: z.string().min(1, "Author is required"),

  publishedYear: z
    .number({
      required_error: "Published year is required",
      invalid_type_error: "Published year must be a number",
    })
    .int("Year must be an integer")
    .gte(1000, "Year must be at least 1000")
    .lte(new Date().getFullYear(), "Year cannot be in the future")
    .refine((val) => /^\d{4}$/.test(val.toString()), {
      message: "Year must be in YYYY format",
    }),

  genre: z.string().min(1, "Genre is required"),

  stock: z
    .number({
      required_error: "Stock is required",
      invalid_type_error: "Stock must be a number",
    })
    .int("Stock must be an integer")
    .min(1, "Stock must be at least 1"),
});
