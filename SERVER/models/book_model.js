import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
    bookName: {
        type: String,
        required: true,
    },
    author: {
        type: String,
        required: true,
    },
    category: {
        type: String,
        required: true,
    },
    book_image: {
        type: String,
        required: true,
    },
    book_pdf: {
        type: String,
        required: true,
    },
});

const Book = mongoose.model("Book", bookSchema);

export default Book;
