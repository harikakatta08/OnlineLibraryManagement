// import { Router } from "express";
// import { addBook, updateBook, getAllBooks, deleteBook, getBookById, viewBookPdf } from "../controllers/book.cont.js";
// import { upload } from "../utils/s3upload.js";
// import { isAdmin } from "../middlewares/adminCheck.Middleware.js";
// import { authenticateToken } from '../middlewares/auth.middleware.js';

// const router = Router();

// router.post('/add-book', authenticateToken, isAdmin, upload.fields([{ name: 'cover', maxCount: 1 }, { name: 'book', maxCount: 1 }]), addBook);
// router.get('/get-books', getAllBooks);
// router.get('/get-book/:id', getBookById);
// router.get('/view-pdf/:id', viewBookPdf);
// router.put('/update-book/:id', authenticateToken, isAdmin, upload.fields([{ name: 'cover', maxCount: 1 }, { name: 'book', maxCount: 1 }]), updateBook);
// router.delete('/delete-book/:id', authenticateToken, isAdmin, deleteBook);


// export default router;

import { Router } from "express";
import {
  addBook,
  updateBook,
  getAllBooks,
  deleteBook,
  getBookById,
  viewBookPdf,
  getBookCountFromStats // ✅ added for stats
} from "../controllers/book.cont.js";
import { upload } from "../utils/s3upload.js";
import { isAdmin } from "../middlewares/adminCheck.Middleware.js";
import { authenticateToken } from '../middlewares/auth.middleware.js';

const router = Router();

router.post(
  '/add-book',
  authenticateToken,
  isAdmin,
  upload.fields([{ name: 'cover', maxCount: 1 }, { name: 'book', maxCount: 1 }]),
  addBook
);

router.get('/get-books', getAllBooks);
router.get('/get-book/:id', getBookById);
router.get('/view-pdf/:id', viewBookPdf);
router.put('/update-book/:id',authenticateToken,isAdmin,upload.fields([{ name: 'cover', maxCount: 1 }, { name: 'book', maxCount: 1 }]),updateBook);

router.delete('/delete-book/:id', authenticateToken, isAdmin, deleteBook);

// ✅ Route to get total book count from Stats
router.get('/book-count', getBookCountFromStats);

export default router;
