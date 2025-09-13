import React from 'react'
import { motion } from 'motion/react'
import './section.css'
const Section = () => {
  return (
    <div className='section'>
        <motion.div 
          className='section-left'
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          <img src="2345130.jpg" alt="CloudShelf Image" />
        </motion.div>
        <svg
          width="150"
          height="150"
          viewBox="0 0 100 100"
          style={{position:'absolute', top:800,right:100,zIndex:20}}
        >
          <motion.polygon
            initial={{ x: -10 }}
            animate={{ x: 0 }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
            }}
            points="50,15 90,85 10,85"
            fill="none"
            stroke="skyblue"
            strokeWidth={2}
          />
        </svg>
        <motion.div className='section-right'
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          <h2>Welcome to CloudShelf</h2>
          <p>Your personal gateway to a vast digital library. CloudShelf offers a seamless experience to browse, read, and organize your collection of books, articles, and documents from anywhere, on any device.</p>
          <p>Discover new titles, revisit classics, and keep your entire reading world at your fingertips. Join CloudShelf today and transform the way you interact with knowledge.</p>
        </motion.div>
    </div>
  )
}

export default Section