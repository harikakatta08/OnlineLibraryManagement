import React from 'react'
import './section2.css'
import { motion } from 'motion/react'
const Section2 = () => {
  return (
    <div className='section2'>
      <motion.h2
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeInOut" }}
      >Our Services</motion.h2>
      <motion.div className='service-container'
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: -5 }}
      transition={{ duration: 0.7, ease: "easeInOut" }}
      >
        <div className='service-item'>
          <div className='service-icon'>📚</div>
          <h3>Vast Collection</h3>
          <p>Access millions of books, e-books, audiobooks, and research papers across all genres and subjects.</p>
        </div>
        <div className='service-item'>
          <div className='service-icon'>💡</div>
          <h3>Learning Resources</h3>
          <p>Explore curated resources, online courses, and educational tools to expand your knowledge.</p>
        </div>
        <div className='service-item'>
          <div className='service-icon'>🖇</div>
          <h3>Community & Support</h3>
          <p>Join our community events, workshops, and get personalized assistance from our librarians.</p>
        </div>
      </motion.div>
    </div>
  )
}

export default Section2