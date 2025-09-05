import React, { useContext} from 'react';
import ShopContext  from '../../context/ShopContext'
import './cart.css'

const CartItem = ({product }) => { 
    const { cartItems, addToCart, removeFromCart, updateCart } = useContext(ShopContext);

    return (
        <>
      <div className="cartItem">
                <img src={product.Image} />
                <div className="description"><p><b>{product.Name}</b></p>
                    <p>${product.price} </p>
                    <button onClick={()=>removeFromCart(product.id)}>-</button>
                    <input value={cartItems[product.id]} onChange={(e)=>updateCart(product.id, e.target.value) }/>
                    <button onClick={()=>addToCart(product.id)}>+</button>
                </div>
                
    </div>
    </>
  );
}

export default CartItem;