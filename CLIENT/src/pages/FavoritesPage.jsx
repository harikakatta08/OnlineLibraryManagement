import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import axios from 'axios';
import { Link } from 'react-router-dom'; // Import Link for navigation
import PdfViewer from '../components/PdfViewer'; // Import the PdfViewer component
import { getFavoriteBooks } from '../api/authApi';
import { toast } from 'react-toastify';

const FavoritesPage = () => {
  const { user, token } = useSelector((state) => state.auth);
  const [favoriteBooks, setFavoriteBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [viewingPdf, setViewingPdf] = useState(false); // State for PDF viewer visibility
  const [currentPdfId, setCurrentPdfId] = useState(null); // State for PDF ID to display

  // Function to fetch favorite books
  const fetchFavoriteBooks = async () => {
    if (!user || !user._id || !token) {
      setError(new Error('User not authenticated or ID/token missing.'));
      setLoading(false);
      // Ensure favoriteBooks is an empty array if not authenticated
      setFavoriteBooks([]);
      return;
    }

    try {
      setLoading(true);
      const response = await getFavoriteBooks(user._id, token);

      // console.log('Response from getFavoriteBooks:', response); // Remove these logs after debugging
      // console.log('Data received for favoriteBooks:', response?.data); // Remove these logs after debugging

      // Ensure response is an array before setting state, and handle potential nested 'data' if getFavoriteBooks returns axios response directly
      setFavoriteBooks(Array.isArray(response.data) ? response.data : Array.isArray(response) ? response : []);
    } catch (err) {
      console.error('Error fetching favorite books:', err);
      setError(new Error(err.response?.data?.message || 'Failed to fetch favorite books.'));
      // MODIFIED: Ensure favoriteBooks is an empty array on error
      setFavoriteBooks([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFavoriteBooks();
  }, [user, token]); // Initial fetch and re-fetch if user or token changes

  // PDF Viewer handlers
  const handleViewPdf = (bookId) => {
    setCurrentPdfId(bookId);
    setViewingPdf(true);
  };

  const handleClosePdfViewer = () => {
    setViewingPdf(false);
    setCurrentPdfId(null);
  };

  // Remove from Favorites handler
  const handleRemoveFromFavorites = async (bookId) => {
    if (!user || !user._id || !token) {
        alert('Please log in to remove books from favorites.');
        return;
    }
    try {
        const response = await axios.delete(
            'http://13.222.77.45:5000/api/favorites/remove',
            {
                data: { userId: user._id, bookId: bookId }, // DELETE requests send body via 'data' property
                headers: { Authorization: `Bearer ${token}` }
            }
        );
        // alert(response.data.message || `Removed from favorites!`);
        toast.info(response.data.message)
        // Re-fetch favorites to update the list
        fetchFavoriteBooks();
    } catch (error) {
        console.error('Error removing from favorites:', error);
        alert(error.response?.data?.message || 'Failed to remove from favorites.');
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <Link to="/main" style={{ textDecoration: 'none', color: '#007bff', marginBottom: '20px', display: 'inline-block' }}>
        &larr; Back to All Books
      </Link>
      <h2>Your Favorite Books</h2>

      {viewingPdf ? (
        // Render PdfViewer if a PDF is being viewed
        <PdfViewer
          pdfUrl={`http://localhost:5000/api/book/view-pdf/${currentPdfId}`}
          onClose={handleClosePdfViewer}
        />
      ) : (
        // Render favorite books list
        <>
                    {loading && <p>Loading favorite books...</p>}
          {error && <p style={{ color: 'red' }}>Error: {error.message}</p>}

          {!loading && !error && Array.isArray(favoriteBooks) && favoriteBooks.length === 0 && (
            <p>You don't have any favorite books yet.</p>
          )}

          {!loading && !error && Array.isArray(favoriteBooks) && favoriteBooks.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
              {favoriteBooks.map((book) => (
                <div key={book._id} style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '10px', width: '200px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                  <img
                    src={book.book_image} // Display the book cover image
                    alt={book.bookName}
                    style={{ width: '100%', height: '250px', objectFit: 'cover', borderRadius: '4px', cursor: 'pointer' }}
                    onClick={() => handleViewPdf(book._id)} // Make image clickable to view PDF
                  />
                  <h3 style={{ margin: '10px 0 5px 0' }}>{book.bookName}</h3>
                  <p style={{ fontSize: '0.9em', color: '#555' }}>Author: {book.author}</p>
                  <p style={{ fontSize: '0.9em', color: '#555' }}>Category: {book.category}</p>
                  <button
                    onClick={() => handleRemoveFromFavorites(book._id)}
                    style={{ marginTop: '10px', padding: '8px 15px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                  >
                    Remove from Favorites
                  </button>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default FavoritesPage;
