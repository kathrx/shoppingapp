import React, { useContext} from 'react';
import Products from '../../Data/Products';
import ShopContext  from '../../context/ShopContext';
import CartItem from './CartItem'
import './cart.css'
import { useNavigate} from 'react-router-dom'

function GetDefaultCart() {
    let cart = {};
    for (let i = 1; i < Products.length + 1; i++) {
        cart[i] = 0;
    }
    return cart;
}
const Cart = () => {
   
    const { cartItems, checkout, getTotalCartAmount } = useContext(ShopContext);
    
    const totalAmount = getTotalCartAmount().toFixed(2);
    const navigate = useNavigate();
   
    return (
      <>
          <div className="cart">
                <h2>This is your cart</h2>
                <div>
                    {Products.map(product => (cartItems[product.id] > 0 && <CartItem product={ product}  />))}
                </div> 
                {totalAmount  > 0 ?
                    <div className="cartbtn">
                        <div ><b>subtotal</b>: ${totalAmount}</div>
                        <button onClick={() => navigate('/Shop')}>Continue Shopping</button>
                        <button onClick={checkout}>Check Out</button>
                    </div>
                    :
                   <div>no item in your cart</div>
                }
          </div>
      </>
  );
}

export default Cart;