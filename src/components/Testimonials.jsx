import React from 'react'
import '../style/Testimonials.css';

const Testimonials = () => {
  return (
    <section className='testimonial-section'>
     <div className='testimonial-container'>
        <p className='testimonial-quote'>
            "The best Egusi soup I've had in Lagos. It tasted exactly like home.  Saving me hours of sunday cooking!"
        </p>
        <span className='testimonial-author'>- Bukola A. (Happy Customer)</span>
        </div>
         
    
     <div className='testimonial-container'>
        <p className='testimonial-quote'>
           "I must confess the Oha soup i orederd last week was very delicious ,am coming back!"
        </p>
        <span className='testimonial-author'>- Amaka Uzo. (Happy Customer)</span>
        </div>   

    </section>
    
      
    
  )
}

export default Testimonials
