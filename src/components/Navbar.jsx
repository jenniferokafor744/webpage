
import { Link } from 'react-router-dom';
import '../style/Navbar.css';



function Navbar() {
  return (
    <nav className='navbar'>
     <div className='nav-container'>
      <div className='nav-logo'>
        <h2>Nifa's</h2>
      </div>
      <div className='nav-links'>
        <Link to='/menu'>Menu</Link>
        <Link to='/contact'>Contact</Link>
      </div>
    </div>
    </nav>
   
  )
}

export default Navbar;
