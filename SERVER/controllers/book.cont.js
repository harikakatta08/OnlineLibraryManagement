// import Book from "../models/book_model.js";
// import { uploadFileToS3, deleteFileFromS3 } from "../utils/s3upload.js";
// import axios from 'axios';
// export const addBook = async (req, res) => {
//     try {
//         const { author, bookName, category } = req.body;
//         const cover = req.files['cover'][0];
//         const book = req.files['book'][0];

//         if (!cover || !book) return res.status(400).json({ message: 'Cover and Book files are required' });

//         const coverUrl = await uploadFileToS3(cover);
//         const bookUrl = await uploadFileToS3(book);

//         const newBook = new Book({
//             author,
//             bookName,
//             book_image: coverUrl,
//             book_pdf: bookUrl,
//             category
//         });

//         await newBook.save();

//         res.status(201).json({ message: 'Book added successfully', book: newBook });
//     } catch (error) {
//         console.error('Error adding book:', error);
//         res.status(500).json({ message: 'Error adding book', error: error.message });
//     }
// };

// export const getAllBooks = async (req, res) => {
//     try {
//         const { category, bookName } = req.query;

//         const filter = {};
//         if (category) {
//             filter.category = category;
//         }
//         if (bookName) {
//             filter.bookName = { $regex: bookName, $options: 'i' }; // Case-insensitive regex search
//         }

//         const books = await Book.find(filter);

//         res.status(200).json(books);
//     } catch (error) {
//         console.error('Error getting all books:', error);
//         res.status(500).json({ message: 'Error getting all books', error: error.message });
//     }
// };

// export const deleteBook = async (req, res) => {
//     try {
//         const { id } = req.params;

//         const book = await Book.findByIdAndDelete(id);  

//         if (!book) return res.status(404).json({ message: 'Book not found' });

//         await deleteFileFromS3(book.book_image);
//         await deleteFileFromS3(book.book_pdf);

//         res.status(200).json({ message: 'Book deleted successfully' });
//     } catch (error) {
//         console.error('Error deleting book:', error);
//         res.status(500).json({ message: 'Error deleting book', error: error.message });
//     }
// };

// export const updateBook = async (req, res) => {
//     try {
//         const { id } = req.params;
//         const { author, bookName, category } = req.body;
//         const coverFile = req.files && req.files['cover'] ? req.files['cover'][0] : null;
//         const bookFile = req.files && req.files['book'] ? req.files['book'][0] : null;

//         const book = await Book.findById(id);

//         if (!book) {
//             return res.status(404).json({ message: 'Book not found' });
//         }

//         // Update text fields if provided
//         if (author !== undefined) book.author = author;
//         if (bookName !== undefined) book.bookName = bookName;
//         if (category !== undefined) book.category = category;

//         // Handle cover image update
//         if (coverFile) {
//             // Delete old cover from S3
//             if (book.book_image) {
//                 await deleteFileFromS3(book.book_image);
//             }
//             // Upload new cover to S3
//             const newCoverUrl = await uploadFileToS3(coverFile);
//             book.book_image = newCoverUrl;
//         }

//         // Handle book PDF update
//         if (bookFile) {
//             // Delete old book PDF from S3
//             if (book.book_pdf) {
//                 await deleteFileFromS3(book.book_pdf);
//             }
//             // Upload new book PDF to S3
//             const newBookUrl = await uploadFileToS3(bookFile);
//             book.book_pdf = newBookUrl;
//         }

//         await book.save();

//         res.status(200).json({ message: 'Book updated successfully', book });
//     } catch (error) {
//         console.error('Error updating book:', error);
//         res.status(500).json({ message: 'Error updating book', error: error.message });
//     }
// };

// export const getBookById = async (req, res) => {
//     try {
//         const { id } = req.params;
//         const book = await Book.findById(id);
//         if (!book) {
//             return res.status(404).json({ message: 'Book not found' });
//         }
//         res.status(200).json(book);
//     } catch (error) {
//         console.error('Error fetching book by ID:', error);
//         res.status(500).json({ message: 'Error fetching book', error: error.message });
//     }
// };

// export const viewBookPdf = async (req, res) => {
//     try {
//         const { id } = req.params;
//         const book = await Book.findById(id);

//         if (!book || !book.book_pdf) {
//             return res.status(404).json({ message: 'Book PDF not found' });
//         }

//         const pdfUrl = book.book_pdf;

//         // Fetch the PDF from S3
//         const response = await axios.get(pdfUrl, { responseType: 'arraybuffer' });

//         // Set headers to display the PDF inline
//         res.setHeader('Content-Type', 'application/pdf');
//         res.setHeader('Content-Disposition', 'inline; filename="book.pdf"');
//         res.send(response.data);

//     } catch (error) {
//         console.error('Error viewing book PDF:', error);
//         res.status(500).json({ message: 'Error viewing book PDF', error: error.message });
//     }
// };


import Book from "../models/book_model.js";
import Stats from "../models/stats_model.js"; // ✅ Stats model imported
import { uploadFileToS3, deleteFileFromS3 } from "../utils/s3upload.js";
import axios from 'axios';

// ✅ Add Book Controller
export const addBook = async (req, res) => {
    try {
        const { author, bookName, category } = req.body;
        const cover = req.files['cover'][0];
        const book = req.files['book'][0];

        if (!cover || !book) {
            return res.status(400).json({ message: 'Cover and Book files are required' });
        }

        const coverUrl = await uploadFileToS3(cover);
        const bookUrl = await uploadFileToS3(book);

        const newBook = new Book({
            author,
            bookName,
            book_image: coverUrl,
            book_pdf: bookUrl,
            category
        });

        await newBook.save();

        // ✅ Increment totalBooks in stats
        await Stats.findOneAndUpdate({}, { $inc: { totalBooks: 1 } });

        res.status(201).json({ message: 'Book added successfully', book: newBook });
    } catch (error) {
        console.error('Error adding book:', error);
        res.status(500).json({ message: 'Error adding book', error: error.message });
    }
};

// ✅ Get All Books with Optional Filters
export const getAllBooks = async (req, res) => {
    try {
        const { category, bookName } = req.query;

        const filter = {};
        if (category) filter.category = category;
        if (bookName) filter.bookName = { $regex: bookName, $options: 'i' };

        const books = await Book.find(filter);
        res.status(200).json(books);
    } catch (error) {
        console.error('Error getting all books:', error);
        res.status(500).json({ message: 'Error getting all books', error: error.message });
    }
};

// ✅ Delete Book
export const deleteBook = async (req, res) => {
    try {
        const { id } = req.params;
        const book = await Book.findByIdAndDelete(id);

        if (!book) return res.status(404).json({ message: 'Book not found' });

        await deleteFileFromS3(book.book_image);
        await deleteFileFromS3(book.book_pdf);

        // ✅ Decrement totalBooks in stats
        await Stats.findOneAndUpdate({}, { $inc: { totalBooks: -1 } });

        res.status(200).json({ message: 'Book deleted successfully' });
    } catch (error) {
        console.error('Error deleting book:', error);
        res.status(500).json({ message: 'Error deleting book', error: error.message });
    }
};

// ✅ Update Book (Optional: Replace Files)
export const updateBook = async (req, res) => {
    try {
        const { id } = req.params;
        const { author, bookName, category } = req.body;
        const coverFile = req.files?.['cover']?.[0] || null;
        const bookFile = req.files?.['book']?.[0] || null;

        const book = await Book.findById(id);
        if (!book) return res.status(404).json({ message: 'Book not found' });

        if (author !== undefined) book.author = author;
        if (bookName !== undefined) book.bookName = bookName;
        if (category !== undefined) book.category = category;

        if (coverFile) {
            if (book.book_image) await deleteFileFromS3(book.book_image);
            const newCoverUrl = await uploadFileToS3(coverFile);
            book.book_image = newCoverUrl;
        }

        if (bookFile) {
            if (book.book_pdf) await deleteFileFromS3(book.book_pdf);
            const newBookUrl = await uploadFileToS3(bookFile);
            book.book_pdf = newBookUrl;
        }

        await book.save();
        res.status(200).json({ message: 'Book updated successfully', book });
    } catch (error) {
        console.error('Error updating book:', error);
        res.status(500).json({ message: 'Error updating book', error: error.message });
    }
};

// ✅ Get Book by ID
export const getBookById = async (req, res) => {
    try {
        const { id } = req.params;
        const book = await Book.findById(id);
        if (!book) return res.status(404).json({ message: 'Book not found' });

        res.status(200).json(book);
    } catch (error) {
        console.error('Error fetching book by ID:', error);
        res.status(500).json({ message: 'Error fetching book', error: error.message });
    }
};

// ✅ View Book PDF (Stream from S3)
export const viewBookPdf = async (req, res) => {
    try {
        const { id } = req.params;
        const book = await Book.findById(id);
        if (!book || !book.book_pdf) return res.status(404).json({ message: 'Book PDF not found' });

        const pdfUrl = book.book_pdf;
        const response = await axios.get(pdfUrl, { responseType: 'arraybuffer' });

        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', 'inline; filename="book.pdf"');
        res.send(response.data);
    } catch (error) {
        console.error('Error viewing book PDF:', error);
        res.status(500).json({ message: 'Error viewing book PDF', error: error.message });
    }
};

// ✅ Get Book Count from Stats (for Dashboard)

export const getBookCountFromStats = async (req, res) => {
  try {
    const stats = await Stats.findOne();
    if (!stats) {
      return res.status(404).json({ message: 'Stats not initialized' });
    }
    res.status(200).json({ totalBooks: stats.totalBooks });
  } catch (err) {
    console.error('Error getting book count from stats:', err);
    res.status(500).json({ message: 'Internal server error' });
  }
};
