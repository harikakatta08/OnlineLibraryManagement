import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from '../api/axios';

const EditBook = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    bookName: '',
    author: '',
    category: '',
    cover: null,
    book: null
  });
  const [currentBook, setCurrentBook] = useState(null);

  useEffect(() => {
    fetchBook();
  }, [id]);

  const fetchBook = async () => {
    try {
      const response = await axios.get(`/book/get-book/${id}`);
      const book = response.data;
      setCurrentBook(book);
      setFormData({
        bookName: book.title,
        author: book.author,
        category: book.category,
        cover: null,
        book: null
      });
      setError('');
    } catch (err) {
      setError('Failed to fetch book details');
      console.error('Error fetching book:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: files[0]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const data = new FormData();
      Object.keys(formData).forEach(key => {
        if (formData[key] !== null) {
          data.append(key, formData[key]);
        }
      });

      // Log FormData content before sending
      for (let pair of data.entries()) {
          console.log(pair[0]+ ', ' + pair[1]); 
      }

      await axios.put(`/book/update-book/${id}`, data, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      navigate('/dashboard/books');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update book');
      console.error('Error updating book:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading && !currentBook) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <h2>Edit Book</h2>

      {error && (
        <div style={{
          color: 'red',
          padding: '1rem',
          backgroundColor: '#4a90e2',
          borderRadius: '4px',
          marginBottom: '1rem'
        }}>
          {error}
        </div>
      )}

      <div style={{
        display: 'flex',
        gap: '2rem',
        maxWidth: '1000px',
        margin: '0 auto'
      }}>
        {/* Current Book Preview */}
        {currentBook && (
          <div style={{
            flex: '0 0 300px',
            padding: '1rem',
            backgroundColor: '#f5f5f5',
            borderRadius: '8px'
          }}>
            <h3>Current Book</h3>
            {currentBook.coverUrl && (
              <img
                src={currentBook.coverUrl}
                alt={currentBook.title}
                style={{
                  width: '100%',
                  height: 'auto',
                  borderRadius: '4px',
                  marginBottom: '1rem'
                }}
              />
            )}
            <p><strong>Title:</strong> {currentBook.title}</p>
            <p><strong>Author:</strong> {currentBook.author}</p>
            <p><strong>Category:</strong> {currentBook.category}</p>
          </div>
        )}

        {/* Edit Form */}
        <form onSubmit={handleSubmit} style={{
          flex: '1',
          padding: '1rem'
        }}>
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem' }}>
              Book Name:
              <input
                type="text"
                name="bookName"
                value={formData.bookName}
                onChange={handleInputChange}
                
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  borderRadius: '4px',
                  border: '1px solid #ddd'
                }}
              />
            </label>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem' }}>
              Author:
              <input
                type="text"
                name="author"
                value={formData.author}
                onChange={handleInputChange}
                
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  borderRadius: '4px',
                  border: '1px solid #ddd'
                }}
              />
            </label>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem' }}>
              Category:
              <input
                type="text"
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  borderRadius: '4px',
                  border: '1px solid #ddd'
                }}
              />
            </label>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem' }}>
              New Cover Image (optional):
              <input
                type="file"
                name="cover"
                onChange={handleFileChange}
                accept="image/*"
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  borderRadius: '4px',
                  border: '1px solid #ddd'
                }}
              />
            </label>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem' }}>
              New Book File (PDF) (optional):
              <input
                type="file"
                name="book"
                onChange={handleFileChange}
                accept=".pdf"
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  borderRadius: '4px',
                  border: '1px solid #ddd'
                }}
              />
            </label>
          </div>

          <div style={{
            display: 'flex',
            gap: '1rem',
            justifyContent: 'flex-end'
          }}>
            <button
              type="button"
              onClick={() => navigate('/dashboard/books')}
              style={{
                padding: '0.5rem 1rem',
                borderRadius: '4px',
                border: '1px solid #ddd',
                backgroundColor: 'white',
                cursor: 'pointer'
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              style={{
                padding: '0.5rem 1rem',
                borderRadius: '4px',
                border: 'none',
                backgroundColor: loading ? '#ccc' : '#4caf50',
                color: 'white',
                cursor: loading ? 'not-allowed' : 'pointer'
              }}
            >
              {loading ? 'Updating...' : 'Update Book'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditBook; 