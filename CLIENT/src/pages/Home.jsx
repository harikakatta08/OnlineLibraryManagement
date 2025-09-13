import React from 'react';
import Header from '../components/header/Header';
import Section from '../components/section/Section';
import Section2 from '../components/section/Section2';
import Footer from '../components/footer/Footer';
import Navbar from '../components/navbar/Navbar';

import book1 from '../assets/book1.jpg';
import book2 from '../assets/book2.jpg';
import book3 from '../assets/book3.jpg';
import book4 from '../assets/book4.jpg';
import book5 from '../assets/book5.jpg';
import book6 from '../assets/book6.jpg';
import book7 from '../assets/book7.jpg';
import book8 from '../assets/book8.jpg';

// ✅ 8 Books Total
const upcomingBooks = [
  { title: 'Coming Soon...', image: book1 },
  { title: 'Coming Soon...', image: book2 },
  { title: 'Coming Soon...', image: book3 },
  { title: 'Coming Soon...', image: book4 },
  { title: 'Coming Soon...', image: book5 },
  { title: 'Coming Soon...', image: book6 },
  { title: 'Coming Soon...', image: book7 },
  { title: 'Coming Soon...', image: book8 }
];

const Home = () => {
  return (
    <div>
      <Navbar />
      <Header />
      <Section />

      {/* ✅ Upcoming Books Section */}
      <div style={{ textAlign: 'center', padding: '50px 0', backgroundColor: '#f5f5f5' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '20px' }}>📚 Upcoming Books</h2>
        <p style={{ fontSize: '1rem', color: '#666' }}>
          Stay tuned for exciting new releases coming your way!
        </p>

        {/* Row 1 */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          flexWrap: 'wrap',
          padding: '20px'
        }}>
          {upcomingBooks.slice(0, 4).map((book, index) => (
            <div key={index} style={{ width: '150px', textAlign: 'center', margin: '15px' }}>
              <img
                src={book.image}
                alt={book.title}
                style={{
                  width: '100%',
                  height: '220px',
                  objectFit: 'cover',
                  borderRadius: '8px',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
                  marginBottom: '10px'
                }}
              />
              <p style={{ fontSize: '0.95rem', color: '#333' }}>{book.title}</p>
            </div>
          ))}
        </div>

        {/* Optional Heading Between Rows */}
        <h3 style={{ margin: '20px 0', color: '#444' }}></h3>

        {/* Row 2 */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          flexWrap: 'wrap',
          padding: '20px'
        }}>
          {upcomingBooks.slice(4, 8).map((book, index) => (
            <div key={index + 4} style={{ width: '150px', textAlign: 'center', margin: '15px' }}>
              <img
                src={book.image}
                alt={book.title}
                style={{
                  width: '100%',
                  height: '220px',
                  objectFit: 'cover',
                  borderRadius: '8px',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
                  marginBottom: '10px'
                }}
              />
              <p style={{ fontSize: '0.95rem', color: '#333' }}>{book.title}</p>
            </div>
          ))}
        </div>
      </div>

      <Section2 />
      <Footer />
    </div>
  );
};

export default Home;
