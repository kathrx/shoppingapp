import React, {useContext} from 'react';
import '../../App.css'
import ShopContext from '../../context/ShopContext.jsx'

const Product = (props) => {

    const { id, productName, price, Image } = props.data;
    const { cartItems, addToCart } = useContext(ShopContext);
    const cartItemAmount = cartItems[id];
    return (
        <>
            <div key={id} className="product">
                <img src={Image} />
                <div className="description">
                    <p><b>{productName}</b></p>
                    <p>${price}</p>
                    <p style={{border: "solid 1px black", paddingLeft: "1px", paddingRight: "1px"} }>{cartItemAmount > 0 ? cartItemAmount:0}</p>
                    <button onClick={() => addToCart(id)}>Add to cart</button>
                </div>
            </div>
        </>
  );
}

export default Product;
