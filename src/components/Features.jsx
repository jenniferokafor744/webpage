import React from 'react'
import '../style/Features.css';

const Features = () => {
  return (
    <section className='features-section'>
    <div className='features-container'>
     <h2 className='features-main-title'>WHY ORDER FROM US?</h2>

    <div className='features-grid'>
     <div className='feature-card'> 
        <div className='feature-icon'>🍜</div>
        <h3 className='feature-title'>Always Fresh</h3>
        <p className='feature-text'>
          Every single meal is prepared fresh daily with high-quality ingredients, strenght from our kitchen from our kitchen to your table.
        </p>
     </div>
     <div className='feature-card'>
        <div className='feature-icon'>🧾</div>
        <h3 className='featured-title'>Tailored Menus</h3>
        <p className='feature-text'>
            Customize your weekly orders or meal boxes to match your exact directly preferences and favourite local flavors.
        </p>
     </div>
     
     <div className='feature-card'>
        <div className='feature-icon'>🏍️</div>
        <h3 className='featured-title'>Fast Delivery</h3>
        <p className='feature-text'>
            No long waiting times. Your food is carefully packaged, insullated, and dispatched to arrive hot and right on schedule.
        </p>
    </div>
      </div>
    </div>
    </section>
  )
}

export default Features
