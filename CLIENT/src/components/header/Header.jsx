// import React, { useEffect, useState } from 'react';
// import './header.css';
// import { motion } from 'motion/react';
// import { Link } from 'react-router-dom';

// const Header = () => {
//   const [isMobile, setIsMobile] = useState(false);

//   useEffect(() => {
//     const mediaQuery = window.matchMedia('(max-width: 768px)');
//     setIsMobile(mediaQuery.matches);
  
//     const handleResize = (e) => {
//       setIsMobile(e.matches);
//     };
  
//     mediaQuery.addEventListener('change', handleResize);
//     return () => mediaQuery.removeEventListener('change', handleResize);
//   }, []);
  

//   return (
//     <div className='header'>
//       {!isMobile && (
//         <>
//           <motion.img
//             initial={{ x: -20 }}
//             animate={{ x: 0 }}
//             transition={{
//               duration: 2,
//               repeat: Infinity,
//               repeatType: 'reverse',
//               ease: 'easeInOut',
//             }}
//             src="neon.png"
//             width={350}
//             style={{ position: 'absolute', top: 0, left: 0, zIndex: 10, opacity: 0.5 }}
//           />
//           <motion.img
//             initial={{ y: -20 }}
//             animate={{ y: 0 }}
//             transition={{
//               duration: 2,
//               repeat: Infinity,
//               repeatType: 'reverse',
//               ease: 'easeInOut',
//             }}
//             src="laptop.png"
//             width={300}
//             height={200}
//             style={{ position: 'absolute', top: 20, right: 10, zIndex: 10, opacity: 0.5, rotate: 12 }}
//           />
//           <motion.img
//             initial={{ y: -20 }}
//             animate={{ y: 0 }}
//             transition={{
//               duration: 2,
//               repeat: Infinity,
//               repeatType: 'reverse',
//               ease: 'easeInOut',
//             }}
//             src="book.png"
//             width={200}
//             height={200}
//             style={{ position: 'absolute', top: 300, right: 300, zIndex: 10, opacity: 0.5, rotate: 12 }}
//           />
//           <svg
//             width="100"
//             height="100"
//             style={{ position: 'absolute', top: 200, right: 200, zIndex: 10 }}
//           >
//             <motion.circle
//               initial={{ scale: 0.6 }}
//               animate={{ scale: 0.9 }}
//               transition={{
//                 duration: 2,
//                 repeat: Infinity,
//                 repeatType: 'reverse',
//                 ease: 'easeInOut',
//               }}
//               cx="50"
//               cy="50"
//               r="40"
//               fill="none"
//               stroke="skyblue"
//               strokeWidth={2}
//             />
//           </svg>
//           <motion.img
//             initial={{ x: -20 }}
//             animate={{ x: 0 }}
//             transition={{
//               duration: 2,
//               repeat: Infinity,
//               repeatType: 'reverse',
//               ease: 'easeInOut',
//             }}
//             src="library.png"
//             width={150}
//             style={{ position: 'absolute', top: 350, left: 190, rotate: -30, zIndex: 10, opacity: 0.5 }}
//           />
//         </>
//       )}

//       <motion.h1
//         initial={{ opacity: 0, y: 50 }}
//         whileInView={{ opacity: 1, y: 2 }}
//         transition={{ duration: 0.8, ease: 'easeInOut' }}
//         className='header1'
//       >
//         Discover, Read, Learn – Anywhere, Anytime.
//       </motion.h1>

//       <motion.h3
//         initial={{ opacity: 0, y: 50 }}
//         whileInView={{ opacity: 1, y: 2 }}
//         transition={{ duration: 0.8, ease: 'easeInOut' }}
//         className='header2'
//       >
//         CloudShelf. Your destination for books and beyond. Browse and discover.
//       </motion.h3>

//       <br /><br />
//       <Link className='btn' to={'/signup'}>
//         Get Started
//       </Link>
//     </div>
//   );
// };

// export default Header;
import React, { useEffect, useState } from 'react';
import './header.css';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Header = () => {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const isMobile = windowWidth <= 768;

  return (
    <motion.div className="header">
      <motion.img
        initial={{ x: -20 }}
        animate={{ x: 0 }}
        transition={{
          duration: 2,
          repeat: isMobile ? 0 : Infinity, // ⬅️ NO repeat on mobile
          repeatType: 'reverse',
          ease: 'easeInOut',
        }}
        src="neon.png"
        width={350}
        style={{ position: 'absolute', top: 0, left: 0, zIndex: 10, opacity: 0.5 }}
      />

      {/* Repeat this logic for other animated elements */}
      
      <motion.h1
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 2 }}
        transition={{ duration: 0.8, ease: 'easeInOut' }}
        className="header1"
      >
        Discover, Read, Learn – Anywhere, Anytime.
      </motion.h1>

      <motion.h3
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 2 }}
        transition={{ duration: 0.8, ease: 'easeInOut' }}
        className="header2"
      >
        CloudShelf. Your destination for books and beyond. Browse and discover.
      </motion.h3>

      <br />
      <br />
      <Link className="btn" to="/signup">Get Started</Link>
    </motion.div>
  );
};

export default Header;
