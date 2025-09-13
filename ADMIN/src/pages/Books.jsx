



// import React, { useEffect, useState } from 'react';
// import axios from '../api/axios';
// import { useNavigate } from 'react-router-dom';

// const Books = () => {
//   const [books, setBooks] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');
//   const navigate = useNavigate();

//   useEffect(() => {
//     fetchBooks();
//   }, []);

//   const fetchBooks = async () => {
//     try {
//       const response = await axios.get('/book/get-books');
//       setBooks(response.data);
//       setError('');
//     } catch (err) {
//       setError('Failed to fetch books');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleDelete = async (id) => {
//     if (!window.confirm('Are you sure you want to delete this book?')) return;

//     try {
//       await axios.delete(`/book/delete-book/${id}`);
//       fetchBooks();
//     } catch (err) {
//       setError('Failed to delete book');
//     }
//   };

//   const handleViewPdf = (book) => {
//     if (book.book_pdf) {
//       window.open(book.book_pdf, '_blank');
//     } else {
//       setError('PDF not available for this book');
//     }
//   };

//   if (loading) return <div>Loading...</div>;

//   return (
//     <div>
//       <h2 style={{ marginBottom: '1rem' }}>Books</h2>

//       {error && (
//         <div style={{
//           color: 'red',
//           padding: '1rem',
//           backgroundColor: '#ffebee',
//           borderRadius: '4px',
//           marginBottom: '1rem'
//         }}>
//           {error}
//         </div>
//       )}

//       <div style={{
//         display: 'grid',
//         gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
//         gap: '1.5rem'
//       }}>
//         {books.map((book) => (
//           <div
//             key={book._id}
//             style={{
//               borderRadius: '8px',
//               backgroundColor: 'white',
//               boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
//               overflow: 'hidden',
//               display: 'flex',
//               flexDirection: 'column',
//               height: '100%',
//               transition: 'transform 0.2s',
//             }}
//           >
//             <div
//               style={{
//                 position: 'relative',
//                 height: '180px',
//                 backgroundColor: '#f0f0f0',
//                 cursor: 'pointer',
//               }}
//               onClick={() => handleViewPdf(book)}
//               title="Click to view PDF"
//             >
//               {book.book_image ? (
//                 <img
//                   src={book.book_image}
//                   alt={book.bookName}
//                   style={{
//                     width: '100%',
//                     height: '100%',
//                     objectFit: 'cover'
//                   }}
//                   onError={(e) => {
//                     e.target.onerror = null;
//                     e.target.style.display = 'none';
//                     e.target.parentElement.querySelector('.no-cover').style.display = 'flex';
//                   }}
//                 />
//               ) : null}

//               <div
//                 className="no-cover"
//                 style={{
//                   display: book.book_image ? 'none' : 'flex',
//                   alignItems: 'center',
//                   justifyContent: 'center',
//                   position: 'absolute',
//                   top: 0,
//                   left: 0,
//                   width: '100%',
//                   height: '100%',
//                   backgroundColor: '#ccc',
//                   color: '#555',
//                   fontSize: '0.9rem'
//                 }}
//               >
//                 No Cover
//               </div>

//               {book.book_pdf && (
//                 <div style={{
//                   position: 'absolute',
//                   bottom: '8px',
//                   left: '8px',
//                   right: '8px',
//                   backgroundColor: 'rgba(0, 0, 0, 0.6)',
//                   color: 'white',
//                   padding: '6px',
//                   borderRadius: '4px',
//                   fontSize: '0.8rem',
//                   textAlign: 'center',
//                 }}>
//                   Click to View PDF
//                 </div>
//               )}
//             </div>

//             <div style={{
//               padding: '0.8rem',
//               display: 'flex',
//               flexDirection: 'column',
//               height: '100%',
//               flexGrow: 1,
//             }}>
//               <h3 style={{ margin: '0 0 0.4rem', fontSize: '1rem' }}>{book.bookName}</h3>
//               <p style={{ margin: 0, fontSize: '0.85rem', color: '#555' }}>By {book.author}</p>
//               <p style={{ fontSize: '0.75rem', color: '#777', marginTop: '0.4rem' }}>{book.category}</p>

//               <div style={{
//                 display: 'flex',
//                 gap: '0.4rem',
//                 marginTop: 'auto',
//               }}>
//                 <button
//                   onClick={() => navigate(`/dashboard/edit-book/${book._id}`)}
//                   style={{
//                     flex: 1,
//                     backgroundColor: '#007bff',
//                     color: 'white',
//                     border: 'none',
//                     padding: '0.4rem',
//                     borderRadius: '4px',
//                     fontSize: '0.8rem',
//                     cursor: 'pointer',
//                   }}
//                 >
//                   Edit
//                 </button>
//                 <button
//                   onClick={() => handleDelete(book._id)}
//                   style={{
//                     flex: 1,
//                     backgroundColor: '#dc3545',
//                     color: 'white',
//                     border: 'none',
//                     padding: '0.4rem',
//                     borderRadius: '4px',
//                     fontSize: '0.8rem',
//                     cursor: 'pointer',
//                   }}
//                 >
//                   Delete
//                 </button>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Books;






import React, { useEffect, useState } from 'react';
import axios from '../api/axios';
import { useNavigate } from 'react-router-dom';

const Books = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const response = await axios.get('/book/get-books');
      setBooks(response.data);
      setError('');
    } catch (err) {
      setError('Failed to fetch books');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this book?')) return;

    try {
      await axios.delete(`/book/delete-book/${id}`);
      fetchBooks();
    } catch (err) {
      setError('Failed to delete book');
    }
  };

  const handleViewPdf = (book) => {
    if (book.book_pdf) {
      window.open(book.book_pdf, '_blank');
    } else {
      setError('PDF not available for this book');
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h2 style={{ marginBottom: '1rem' }}>Books</h2>

      {error && (
        <div style={{
          color: 'red',
          padding: '1rem',
          backgroundColor: '#ffebee',
          borderRadius: '4px',
          marginBottom: '1rem'
        }}>
          {error}
        </div>
      )}

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
        gap: '1.5rem'
      }}>
        {books.map((book) => (
          <div
            key={book._id}
            style={{
              borderRadius: '8px',
              backgroundColor: 'white',
              boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              height: '100%',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.03)';
              e.currentTarget.style.boxShadow = '0 6px 12px rgba(0,0,0,0.15)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.boxShadow = '0 2px 6px rgba(0,0,0,0.1)';
            }}
          >
            <div
              style={{
                position: 'relative',
                height: '180px',
                backgroundColor: '#f0f0f0'
              }}
              onClick={() => handleViewPdf(book)}
              title="Click to view PDF"
            >
              {book.book_image ? (
                <img
                  src={book.book_image}
                  alt={book.bookName}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                  }}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.style.display = 'none';
                    e.target.parentElement.querySelector('.no-cover').style.display = 'flex';
                  }}
                />
              ) : null}

              <div
                className="no-cover"
                style={{
                  display: book.book_image ? 'none' : 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  backgroundColor: '#ccc',
                  color: '#555',
                  fontSize: '0.9rem'
                }}
              >
                No Cover
              </div>

              {book.book_pdf && (
                <div style={{
                  position: 'absolute',
                  bottom: '8px',
                  left: '8px',
                  right: '8px',
                  backgroundColor: 'rgba(0, 0, 0, 0.6)',
                  color: 'white',
                  padding: '6px',
                  borderRadius: '4px',
                  fontSize: '0.8rem',
                  textAlign: 'center',
                }}>
                  Click to View PDF
                </div>
              )}
            </div>

            <div style={{
              padding: '0.8rem',
              display: 'flex',
              flexDirection: 'column',
              height: '100%',
              flexGrow: 1,
            }}>
              <h3 style={{ margin: '0 0 0.4rem', fontSize: '1rem' }}>{book.bookName}</h3>
              <p style={{ margin: 0, fontSize: '0.85rem', color: '#555' }}>By {book.author}</p>
              <p style={{ fontSize: '0.75rem', color: '#777', marginTop: '0.4rem' }}>{book.category}</p>

              <div style={{
                display: 'flex',
                gap: '0.4rem',
                marginTop: 'auto',
              }}>
                <button
                  onClick={() => navigate(`/dashboard/edit-book/${book._id}`)}
                  style={{
                    flex: 1,
                    backgroundColor: '#007bff',
                    color: 'white',
                    border: 'none',
                    padding: '0.4rem',
                    borderRadius: '4px',
                    fontSize: '0.8rem',
                    cursor: 'pointer',
                  }}
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(book._id)}
                  style={{
                    flex: 1,
                    backgroundColor: '#dc3545',
                    color: 'white',
                    border: 'none',
                    padding: '0.4rem',
                    borderRadius: '4px',
                    fontSize: '0.8rem',
                    cursor: 'pointer',
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Books;

