const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    author: { type: String, required: true },

    publishedYear: {
      type: Number,
      required: true,
      min: [1000, "Year must be at least 1000"],
      max: [new Date().getFullYear(), "Year cannot be in the future"],
      validate: {
        validator: function (v) {
          return /^\d{4}$/.test(v);
        },
        message: (props) => `${props.value} is not a valid year format (YYYY)`,
      },
    },

    genre: { type: String, required: true },

    stock: {
      type: Number,
      required: true,
      min: [1, "Stock must be at least 1"],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Book", bookSchema);
