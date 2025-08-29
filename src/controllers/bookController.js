const Book = require("../models/Book");
const ApiResponse = require("../utils/ApiResponse");

exports.addBook = async (req, res, next) => {
  try {
    const book = await Book.create(req.body);
    res.status(201).json(new ApiResponse(201, book, "Book added"));
  } catch (err) {
    next(err);
  }
};

exports.getBooks = async (req, res, next) => {
  try {
    const {
      genre,
      author,
      minYear,
      available,
      limit = 10,
      offset = 0,
    } = req.query;

    const filter = {};

    if (genre) filter.genre = genre;
    if (author) filter.author = author;
    if (minYear) filter.publishedYear = { $gte: parseInt(minYear, 10) };
    if (available === "true") filter.stock = { $gt: 0 };

    const total = await Book.countDocuments(filter);

    const books = await Book.find(filter)
      .skip(parseInt(offset, 10))
      .limit(parseInt(limit, 10));

    res.json(
      new ApiResponse(
        200,
        {
          total,
          count: books.length,
          limit: parseInt(limit, 10),
          offset: parseInt(offset, 10),
          results: books,
        },
        "Books fetched successfully"
      )
    );
  } catch (err) {
    next(new ApiError(500, "Failed to fetch books"));
  }
};

exports.checkoutBook = async (req, res) => {
  try {
    const { id } = req.params;

    const book = await Book.findById(id);
    if (!book) {
      return res.status(404).json(new ApiResponse(404, null, "Book not found"));
    }

    if (book.stock <= 0) {
      return res
        .status(400)
        .json(new ApiResponse(400, null, "Book is out of stock"));
    }

    book.stock -= 1;
    await book.save();

    return res
      .status(200)
      .json(new ApiResponse(200, book, "Book checked out successfully"));
  } catch (err) {
    console.error(err);
    return res.status(500).json(new ApiResponse(500, null, "Server error"));
  }
};
