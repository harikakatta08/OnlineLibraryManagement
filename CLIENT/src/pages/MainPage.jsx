
// // import React, { useEffect, useState } from 'react';
// // import { useDispatch, useSelector } from 'react-redux';
// // import { logout } from '../store/Authslice';
// // import PdfViewer from '../components/PdfViewer';
// // import { Link } from 'react-router-dom';
// // import { getBooks, addFavorite } from '../api/authApi';
// // import './style/mainpage.css';
// // import '../components/header/header.css';
// // import { motion } from "motion/react";
// // import Section from '../components/section/Section';
// // import Footer from '../components/footer/Footer';
// // import { toast } from 'react-toastify';

// // const MainPage = () => {
// //   const dispatch = useDispatch();
// //   const { user, token } = useSelector((state) => state.auth);
// //   const [books, setBooks] = useState([]);
// //   const [searchTerm, setSearchTerm] = useState('');
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState(null);
// //   const [viewingPdf, setViewingPdf] = useState(false);
// //   const [currentPdfId, setCurrentPdfId] = useState(null);

// //   const fetchBooks = async (term = '') => {
// //     try {
// //       setLoading(true);
// //       const data = await getBooks(term);
// //       const sorted = data.sort((a, b) => a.bookName.localeCompare(b.bookName));
// //       setBooks(sorted);
// //       setError(null);
// //     } catch (err) {
// //       setError(err);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   // Initial fetch
// //   useEffect(() => {
// //     fetchBooks();
// //   }, []);

// //   // Fetch books on each keypress
// //   useEffect(() => {
// //     fetchBooks(searchTerm);
// //   }, [searchTerm]);

// //   const handleKeyDown = (e) => {
// //     if (e.key === 'Enter') {
// //       fetchBooks(searchTerm);
// //     }
// //   };

// //   const handleLogout = () => {
// //     dispatch(logout());
// //     window.location.href = '/';
// //   };

// //   const handleViewPdf = (bookId) => {
// //     setCurrentPdfId(bookId);
// //     setViewingPdf(true);
// //   };

// //   const handleClosePdfViewer = () => {
// //     setViewingPdf(false);
// //     setCurrentPdfId(null);
// //   };

// //   const handleAddToFavorites = async (bookId) => {
// //     if (!user || !user._id || !token) {
// //       alert('Please log in to add books to favorites.');
// //       return;
// //     }

// //     try {
// //       const response = await addFavorite(user._id, bookId, token);
// //       toast.success(response.message);
// //     } catch (error) {
// //       toast.error(error.response?.data?.message || 'Failed to add to favorites.');
// //     }
// //   };

// //   return (
// //     <div>
// //       <div className='mainnav'>
// //         <img src='logo2.png' alt='logo' className='img' />
// //         <h2 style={{ display: 'inline-block', marginRight: '20px' }}>
// //           Welcome, {user?.name || 'User'}!
// //         </h2>
// //         <button onClick={handleLogout} className='btnn' style={{ marginRight: '10px', float: 'right' }}>
// //           Logout
// //         </button>
// //         <Link to="/favorites"
// //           style={{
// //             padding: '8px 15px', backgroundColor: '#28a745', color: 'white',
// //             border: 'none', borderRadius: '4px', textDecoration: 'none',
// //             float: 'right', marginTop: '30px', marginRight: '30px'
// //           }}>
// //           View Favorites
// //         </Link>
// //       </div>

// //       {/* Header Section */}
// //       <motion.div className='header'>
// //         <motion.img initial={{ x: -20 }} animate={{ x: 0 }} transition={{ duration: 2, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }} src="neon.png" width={350} style={{ position: 'absolute', top: 0, left: 0, zIndex: 10, opacity: 0.50 }} />
// //         <motion.img initial={{ y: -20 }} animate={{ y: 0 }} transition={{ duration: 2, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }} src="laptop.png" width={300} height={200} style={{ position: 'absolute', top: 20, right: 10, zIndex: 10, opacity: 0.50, rotate: 12 }} />
// //         <motion.img initial={{ y: -20 }} animate={{ y: 0 }} transition={{ duration: 2, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }} src="book.png" width={200} height={200} style={{ position: 'absolute', top: 300, right: 300, zIndex: 10, opacity: 0.50, rotate: 12 }} />
// //         <svg width="100" height="100" style={{ position: 'absolute', top: 200, right: 200, zIndex: 10 }}>
// //           <motion.circle initial={{ scale: 0.6 }} animate={{ scale: 0.9 }} transition={{ duration: 2, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }} cx="50" cy="50" r="40" fill="none" stroke="skyblue" strokeWidth={2} />
// //         </svg>
// //         <motion.img initial={{ x: -20 }} animate={{ x: 0 }} transition={{ duration: 2, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }} src="library.png" width={150} style={{ position: 'absolute', top: 350, left: 190, rotate: -30, zIndex: 10, opacity: 0.50 }} />
// //         <motion.h1 initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 2 }} transition={{ duration: 0.8, ease: "easeInOut" }} className='header1'>Discover, Read, Learn – Anywhere, Anytime.</motion.h1>
// //         <motion.h3 initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 2 }} transition={{ duration: 0.8, ease: "easeInOut" }} className='header2'>CloudShelf. Your destination for books and beyond. Browse and discover.</motion.h3>
// //       </motion.div>

// //       {viewingPdf ? (
// //         <PdfViewer
// //           pdfUrl={`http://localhost:5000/api/book/view-pdf/${currentPdfId}`}
// //           onClose={handleClosePdfViewer}
// //         />
// //       ) : (
// //         <>
// //           {/* Search Bar with Outline Icon */}
// //           <div style={{ marginTop: '10px', display: 'flex', justifyContent: 'center' }}>
// //             <div style={{
// //               position: 'relative',
// //               width: '50%',
// //               maxWidth: '500px'
// //             }}>
// //               <input
// //                 type="text"
// //                 placeholder="Search by book name..."
// //                 value={searchTerm}
// //                 onChange={(e) => setSearchTerm(e.target.value)}
// //                 onKeyDown={handleKeyDown}
// //                 className='searchbar'
// //                 style={{
// //                   width: '100%',
// //                   padding: '10px 40px 10px 15px',
// //                   borderRadius: '8px',
// //                   border: '1px solid #ccc',
// //                   fontSize: '16px'
// //                 }}
// //               />
// //               <svg
// //                 xmlns="http://www.w3.org/2000/svg"
// //                 width="20"
// //                 height="20"
// //                 fill="none"
// //                 stroke="currentColor"
// //                 strokeWidth="2"
// //                 strokeLinecap="round"
// //                 strokeLinejoin="round"
// //                 className="feather feather-search"
// //                 style={{
// //                   position: 'absolute',
// //                   right: '12px',
// //                   top: '50%',
// //                   transform: 'translateY(-50%)',
// //                   color: '#888'
// //                 }}
// //               >
// //                 <circle cx="10" cy="10" r="5.5" />
// //                 <line x1="21" y1="21" x2="16.65" y2="16.65" />
// //               </svg>
// //             </div>
// //           </div>

// //           {error && <p style={{ textAlign: 'center', color: 'red', marginTop: '20px' }}>Error: {error.message}</p>}
// //           {!error && books.length === 0 && (
// //             <p style={{ textAlign: 'center', marginTop: '20px' }}>No books found.</p>
// //           )}

// //           <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px', marginTop: '20px' }}>
// //             {books.map((book) => (
// //               <div
// //                 key={book._id}
// //                 style={{
// //                   border: '1px solid #ddd', padding: '15px', width: '250px',
// //                   borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
// //                 }}
// //               >
// //                 <img
// //                   src={book.book_image}
// //                   alt={book.bookName}
// //                   style={{ width: '100%', height: '300px', objectFit: 'cover', borderRadius: '4px' }}
// //                   onClick={() => handleViewPdf(book._id)}
// //                 />
// //                 <h3 style={{ margin: '12px 0 6px 0', fontSize: '1.2em' }}>{book.bookName}</h3>
// //                 <p style={{ fontSize: '0.95em', color: '#555', marginBottom: '5px' }}>Author: {book.author}</p>
// //                 <p style={{ fontSize: '0.95em', color: '#555' }}>Category: {book.category}</p>
// //                 <button
// //                   onClick={() => handleAddToFavorites(book._id)}
// //                   style={{
// //                     marginTop: '5px', padding: '10px 16px',
// //                     backgroundColor: '#4fc3f7', color: 'white',
// //                     border: 'none', borderRadius: '4px', cursor: 'pointer',
// //                     fontSize: '0.9em'
// //                   }}
// //                 >
// //                   Add to Favorites
// //                 </button>
// //               </div>
// //             ))}
// //           </div>

// //           <Section />
// //           <Footer />
// //         </>
// //       )}
// //     </div>
// //   );
// // };

// // export default MainPage;
// import React, { useEffect, useState } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { logout } from '../store/Authslice';
// import PdfViewer from '../components/PdfViewer';
// import { Link } from 'react-router-dom';
// import { getBooks, addFavorite } from '../api/authApi';
// import './style/mainpage.css';
// import '../components/header/header.css';
// import { motion } from "motion/react";
// import Section from '../components/section/Section';
// import Footer from '../components/footer/Footer';
// import { toast } from 'react-toastify';
// import '../index.css';
// const MainPage = () => {
//   const dispatch = useDispatch();
//   const { user, token } = useSelector((state) => state.auth);
//   const [books, setBooks] = useState([]);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [viewingPdf, setViewingPdf] = useState(false);
//   const [currentPdfId, setCurrentPdfId] = useState(null);

//   const fetchBooks = async (term = '') => {
//     try {
//       setLoading(true);
//       const data = await getBooks(term);
//       const sorted = data.sort((a, b) => a.bookName.localeCompare(b.bookName));
//       setBooks(sorted);
//       setError(null);
//     } catch (err) {
//       setError(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchBooks();
//   }, []);

//   useEffect(() => {
//     fetchBooks(searchTerm);
//   }, [searchTerm]);

//   const handleKeyDown = (e) => {
//     if (e.key === 'Enter') {
//       fetchBooks(searchTerm);
//     }
//   };

//   const handleLogout = () => {
//     dispatch(logout());
//     window.location.href = '/';
//   };

//   const handleViewPdf = (bookId) => {
//     setCurrentPdfId(bookId);
//     setViewingPdf(true);
//   };

//   const handleClosePdfViewer = () => {
//     setViewingPdf(false);
//     setCurrentPdfId(null);
//   };

//   const handleAddToFavorites = async (bookId) => {
//     if (!user || !user._id || !token) {
//       alert('Please log in to add books to favorites.');
//       return;
//     }

//     try {
//       const response = await addFavorite(user._id, bookId, token);
//       toast.success(response.message);
//     } catch (error) {
//       toast.error(error.response?.data?.message || 'Failed to add to favorites.');
//     }
//   };

//   return (
//     <div>
//       <div className='mainnav'>
//         <img src='logo2.png' alt='logo' className='img' />
//         <h2 style={{ display: 'inline-block', marginRight: '20px' }}>
//           Welcome, {user?.name || 'User'}!
//         </h2>
//         <button onClick={handleLogout} className='btnn' style={{ marginRight: '10px', float: 'right' }}>
//           Logout
//         </button>
//         <Link to="/favorites"
//           style={{
//             padding: '8px 15px', backgroundColor: '#28a745', color: 'white',
//             border: 'none', borderRadius: '4px', textDecoration: 'none',
//             float: 'right', marginTop: '30px', marginRight: '30px'
//           }}>
//           View Favorites
//         </Link>
//       </div>

//       {/* Header Section */}
//       <motion.div className='header'>
//         <motion.img initial={{ x: -20 }} animate={{ x: 0 }} transition={{ duration: 2, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }} src="neon.png" width={350} style={{ position: 'absolute', top: 0, left: 0, zIndex: 10, opacity: 0.50 }} />
//         <motion.img initial={{ y: -20 }} animate={{ y: 0 }} transition={{ duration: 2, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }} src="laptop.png" width={300} height={200} style={{ position: 'absolute', top: 20, right: 10, zIndex: 10, opacity: 0.50, rotate: 12 }} />
//         <motion.img initial={{ y: -20 }} animate={{ y: 0 }} transition={{ duration: 2, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }} src="book.png" width={200} height={200} style={{ position: 'absolute', top: 300, right: 300, zIndex: 10, opacity: 0.50, rotate: 12 }} />
//         <svg width="100" height="100" style={{ position: 'absolute', top: 200, right: 200, zIndex: 10 }}>
//           <motion.circle initial={{ scale: 0.6 }} animate={{ scale: 0.9 }} transition={{ duration: 2, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }} cx="50" cy="50" r="40" fill="none" stroke="skyblue" strokeWidth={2} />
//         </svg>
//         <motion.img initial={{ x: -20 }} animate={{ x: 0 }} transition={{ duration: 2, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }} src="library.png" width={150} style={{ position: 'absolute', top: 350, left: 190, rotate: -30, zIndex: 10, opacity: 0.50 }} />
//         <motion.h1 initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 2 }} transition={{ duration: 0.8, ease: "easeInOut" }} className='header1'>Discover, Read, Learn – Anywhere, Anytime.</motion.h1>
//         <motion.h3 initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 2 }} transition={{ duration: 0.8, ease: "easeInOut" }} className='header2'>CloudShelf. Your destination for books and beyond. Browse and discover.</motion.h3>
//       </motion.div>

//       {viewingPdf ? (
//         <PdfViewer
//           pdfUrl={`http://localhost:5000/api/book/view-pdf/${currentPdfId}`}
//           onClose={handleClosePdfViewer}
//         />
//       ) : (
//         <>
//           {/* Search Bar */}
//           <div style={{ marginTop: '10px', display: 'flex', justifyContent: 'center' }}>
//             <div style={{
//               position: 'relative',
//               width: '50%',
//               maxWidth: '500px'
//             }}>
//               <input
//                 type="text"
//                 placeholder="Search by book name..."
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//                 onKeyDown={handleKeyDown}
//                 className='searchbar'
//                 style={{
//                   width: '100%',
//                   padding: '10px 40px 10px 15px',
//                   borderRadius: '8px',
//                   border: '1px solid #ccc',
//                   fontSize: '16px'
//                 }}
//               />
//               <svg
//                 xmlns="http://www.w3.org/2000/svg"
//                 width="20"
//                 height="20"
//                 fill="none"
//                 stroke="currentColor"
//                 strokeWidth="2"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 className="feather feather-search"
//                 style={{
//                   position: 'absolute',
//                   right: '12px',
//                   top: '50%',
//                   transform: 'translateY(-50%)',
//                   color: '#888'
//                 }}
//               >
//                 <circle cx="10" cy="10" r="5.5" />
//                 <line x1="21" y1="21" x2="16.65" y2="16.65" />
//               </svg>
//             </div>
//           </div>

//           {error && <p style={{ textAlign: 'center', color: 'red', marginTop: '20px' }}>Error: {error.message}</p>}
//           {!error && books.length === 0 && (
//             <p style={{ textAlign: 'center', marginTop: '20px' }}>No books found.</p>
//           )}

//           <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px', marginTop: '20px', justifyContent: 'center' }}>
//             {books.map((book) => (
//               <div
//                 key={book._id}
//                 style={{
//                   border: '1px solid #ddd',
//                   padding: '5px',
//                   width: '210px',
//                   borderRadius: '8px',
//                   boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
//                 }}
//               >
//                 <img
//                   src={book.book_image}
//                   alt={book.bookName}
//                   style={{
//                     padding: '10px',
//                     width: '70%',
//                     height: '200px',
//                     objectFit: 'cover',
//                     borderRadius: '4px',
//                     marginLeft:'15%',
//                     cursor: 'pointer'
//                   }}
//                   onClick={() => handleViewPdf(book._id)}
//                 />
//                 <h3 style={{ margin: '12px 0 6px 0', fontSize: '1.15em',textAlign:'center' }}>{book.bookName}</h3>
//                 <p style={{ fontSize: '0.95em', color: '#555', marginBottom: '5px',textAlign:'center' }}>Author: {book.author}</p>
//                 <p style={{ fontSize: '0.95em', color: '#555' ,textAlign:'center'}}>Category: {book.category}</p>
//                 <button
//                   onClick={() => handleAddToFavorites(book._id)}
//                   style={{
//                     marginTop: '5px',
//                     padding: '8px 14px',
//                     backgroundColor: '#4fc3f7',
//                     color: 'white',
//                     border: 'none',
//                     borderRadius: '4px',
//                     cursor: 'pointer',
//                     fontSize: '0.9em',
//                     marginLeft:'30px'
//                   }}
//                 >
//                   Add to Favorites
//                 </button>
//               </div>
//             ))}
//           </div>

//           <Section />
//           <Footer />
//         </>
//       )}
//     </div>
//   );
// };

// export default MainPage;
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../store/Authslice';
import PdfViewer from '../components/PdfViewer';
import { Link } from 'react-router-dom';
import { getBooks, addFavorite } from '../api/authApi';
import './style/mainpage.css';
import '../components/header/header.css';
import { motion } from "motion/react";
import Section from '../components/section/Section';
import Footer from '../components/footer/Footer';
import { toast } from 'react-toastify';
import '../index.css';

const MainPage = () => {
  const dispatch = useDispatch();
  const { user, token } = useSelector((state) => state.auth);
  const [books, setBooks] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [viewingPdf, setViewingPdf] = useState(false);
  const [currentPdfId, setCurrentPdfId] = useState(null);

  const fetchBooks = async (term = '') => {
    try {
      setLoading(true);
      const data = await getBooks(term);
      const sorted = data.sort((a, b) => a.bookName.localeCompare(b.bookName));
      setBooks(sorted);
      setError(null);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  useEffect(() => {
    fetchBooks(searchTerm);
  }, [searchTerm]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      fetchBooks(searchTerm);
    }
  };

  const handleLogout = () => {
    dispatch(logout());
    window.location.href = '/';
  };

  const handleViewPdf = (bookId) => {
    setCurrentPdfId(bookId);
    setViewingPdf(true);
  };

  const handleClosePdfViewer = () => {
    setViewingPdf(false);
    setCurrentPdfId(null);
  };

  const handleAddToFavorites = async (bookId) => {
    if (!user || !user._id || !token) {
      alert('Please log in to add books to favorites.');
      return;
    }

    try {
      const response = await addFavorite(user._id, bookId, token);
      toast.success(response.message);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add to favorites.');
    }
  };

  return (
    <div>
      {/* Top Nav */}
      <div className='mainnav' style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '15px 20px' }}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <img src='logo2.png' alt='logo' className='img' style={{ height: '40px', marginRight: '20px' ,marginTop:'-20px'}} />
          <h2>Welcome, {user?.name || 'User'}!</h2>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <Link to="/favorites"
            style={{
              padding: '8px 15px',
              backgroundColor: '#28a745',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              textDecoration: 'none',
              height: '40px',
              display: 'flex',
              alignItems: 'center',
              marginTop:'20px'
            }}
          >
            View Favorites
          </Link>
          <button
            onClick={handleLogout}
            style={{
              padding: '8px 15px',
              backgroundColor: '#4fc3f7',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              height: '40px',
              display: 'flex',
              alignItems: 'center'
            }}
          >
            Logout
          </button>
        </div>
      </div>

      {/* Header Section */}
      <motion.div className='header'>
        <motion.img initial={{ x: -20 }} animate={{ x: 0 }} transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }} src="neon.png" width={350} style={{ position: 'absolute', top: 0, left: 0, zIndex: 10, opacity: 0.50 }} />
        <motion.img initial={{ y: -20 }} animate={{ y: 0 }} transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }} src="laptop.png" width={300} height={200} style={{ position: 'absolute', top: 20, right: 10, zIndex: 10, opacity: 0.50, rotate: 12 }} />
        <motion.img initial={{ y: -20 }} animate={{ y: 0 }} transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }} src="book.png" width={200} height={200} style={{ position: 'absolute', top: 300, right: 300, zIndex: 10, opacity: 0.50, rotate: 12 }} />
        <svg width="100" height="100" style={{ position: 'absolute', top: 200, right: 200, zIndex: 10 }}>
          <motion.circle initial={{ scale: 0.6 }} animate={{ scale: 0.9 }} transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }} cx="50" cy="50" r="40" fill="none" stroke="skyblue" strokeWidth={2} />
        </svg>
        <motion.img initial={{ x: -20 }} animate={{ x: 0 }} transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }} src="library.png" width={150} style={{ position: 'absolute', top: 350, left: 190, rotate: -30, zIndex: 10, opacity: 0.50 }} />
        <motion.h1 initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 2 }} transition={{ duration: 0.8 }} className='header1'    style={{ marginTop: '-100px' }} >
          Discover, Read, Learn – Anywhere, Anytime.
        </motion.h1>
        <motion.h3 initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: -10 }} transition={{ duration: 0.8 }} className='header2'>
          CloudShelf. Your destination for books and beyond. Browse and discover.
        </motion.h3>
      </motion.div>

      {viewingPdf ? (
        <PdfViewer
  pdfUrl={`http://13.222.77.45:5000/api/book/view-pdf/${currentPdfId}`}
  onClose={handleClosePdfViewer}
/>

      ) : (
        <>
          {/* Search Bar */}
          <div style={{ marginTop: '10px', display: 'flex', justifyContent: 'center' }}>
            <div style={{ position: 'relative', width: '50%', maxWidth: '500px' }}>
              <input
                type="text"
                placeholder="Search by book name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyDown={handleKeyDown}
                className='searchbar'
                style={{
                  width: '100%',
                  padding: '10px 40px 10px 15px',
                  borderRadius: '8px',
                  border: '1px solid #ccc',
                  fontSize: '16px'
                }}
              />
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"
                fill="none" stroke="currentColor" strokeWidth="2"
                strokeLinecap="round" strokeLinejoin="round"
                style={{
                  position: 'absolute',
                  right: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: '#888'
                }}
              >
                <circle cx="10" cy="10" r="5.5" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </div>
          </div>

          {/* Error or No Books */}
          {error && <p style={{ textAlign: 'center', color: 'red', marginTop: '20px' }}>Error: {error.message}</p>}
          {!error && books.length === 0 && <p style={{ textAlign: 'center', marginTop: '20px' }}>No books found.</p>}

          {/* Book List */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px', marginTop: '20px', justifyContent: 'center' }}>
            {books.map((book) => (
              <div key={book._id} style={{
                border: '1px solid #ddd',
                padding: '5px',
                width: '210px',
                borderRadius: '8px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
              }}>
                <img
                  src={book.book_image}
                  alt={book.bookName}
                  style={{
                    padding: '10px',
                    width: '70%',
                    height: '200px',
                    objectFit: 'cover',
                    borderRadius: '4px',
                    marginLeft: '15%',
                    cursor: 'pointer'
                  }}
                  onClick={() => handleViewPdf(book._id)}
                />
                <h3 style={{ margin: '12px 0 6px 0', fontSize: '1.15em', textAlign: 'center' }}>{book.bookName}</h3>
                <p style={{ fontSize: '0.95em', color: '#555', marginBottom: '5px', textAlign: 'center' }}>Author: {book.author}</p>
                <p style={{ fontSize: '0.95em', color: '#555', textAlign: 'center' }}>Category: {book.category}</p>
                <button
                  onClick={() => handleAddToFavorites(book._id)}
                  style={{
                    marginTop: '5px',
                    padding: '8px 14px',
                    backgroundColor: '#4fc3f7',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '0.9em',
                    marginLeft: '30px'
                  }}
                >
                  Add to Favorites
                </button>
              </div>
            ))}
          </div>

          <Section />
          <Footer />
        </>
      )}
    </div>
  );
};

export default MainPage;
