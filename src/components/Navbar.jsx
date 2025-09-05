import React from 'react';
import { Link, Outlet } from 'react-router-dom'
import { ShoppingCart } from 'phosphor-react'
import '../App.css'


function Navbar() {
  return (
      <>
      <div >
      <div className="Navbar">
          <Link to="/">Shop</Link>
          <Link to="/Cart"><ShoppingCart size={32} /></Link>
          <Link to="/Login">Login</Link>
          </div>
              <div id="detail">
                  <Outlet />   
            </div>
        </div >
          
      </>
  );
}

export default Navbar;