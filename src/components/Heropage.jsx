import {Link} from 'react-router-dom';
import '../style/heropage.css';


const Heropage = () => {
  return (
    <div className='hero'> 
    <div className='hero-container'>
     <div className='hero-content'>
      <h1 className='hero-title'>
        CHEF-COOKED AFRICAN MEALS DELIVERED <br /> TO YOUR DOORSTEP

      </h1>
      <p className='hero-subtitle'>
        Freshly prepared, authentic dishes tailored to your taste without the <br />
        the stress of cooking.
      </p>
     </div>
     <Link to="/menu">
     <button className='hero-btn'>ORDER YOUR BOX</button>
     </Link>



    </div>
       
      </div>
     

      
    
  )
}

export default Heropage;
