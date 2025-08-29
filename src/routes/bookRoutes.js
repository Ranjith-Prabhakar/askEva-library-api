const express = require("express");
const {
  getBooks,
  addBook,
  checkoutBook,
} = require("../controllers/bookController");
const auth = require("../middleware/auth");
const { bookSchema } = require("../validation/bookSchemas");
const validate = require("../middleware/validate");

const router = express.Router();

router.post("/", auth, validate(bookSchema), addBook);
router.get("/", getBooks);
router.post("/:id/checkout", auth, checkoutBook);

module.exports = router;
