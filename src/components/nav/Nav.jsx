import React, { useState, useContext } from 'react';
import './Nav.css'
import logo from '../../assets/logo.png'
import cart from '../../assets/shopping-cart.png'
import { Link } from 'react-router'
import { Shopcontext } from '../../Context/Shopcontext'

const Nav = () => {
  const [menu, setMenu] = useState("Home");
  const { getTotalCartItems } = useContext(Shopcontext);
  return (
    <div className='navbar'>
      <div className="nav-logo">
        <img src={logo} alt="" />
      </div>
      <ul className="nav-menu">
        <li onClick={() => { setMenu("home") }}><Link to="/">Home</Link> </li>
        <li onClick={() => { setMenu("mens") }}><Link to="/mens">Men</Link></li>
        <li onClick={() => { setMenu("womens") }}><Link to="/womens">Women</Link></li>
        <li onClick={() => { setMenu("kids") }}><Link to="/kids">Kids</Link></li>
      </ul>
      <div className="login-cart">
        <Link to="/login"><button>login</button></Link>
        <Link to="/cart" className="cart-link">
          <img src={cart} alt="Cart" />
          <span className="cart-count">{getTotalCartItems()}</span>
        </Link>
      </div>
    </div>
  )
}

export default Nav;