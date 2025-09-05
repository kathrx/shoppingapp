import {useContext } from 'react'
import ShopContext from '../../context/ShopContext';
import '../../App.css'

function Checkout() {
    const { checkoutItems } = useContext(ShopContext);
    const total = checkoutItems.length>0?checkoutItems.reduce((accumulator, currentValue) => {
        return accumulator + currentValue.price*currentValue.Quantity; 
    }, 0):0;

    return (
        <>
            <div className="checkout">
            <h4>Congratulations! You completed your order. </h4>
                {
                    checkoutItems.length > 0 ? (
                        <>
                            <p>Your invoice:</p>
                            {checkoutItems.map((item) => (<>
                                <p><b>{item.productName}:</b> &nbsp;&nbsp;Price: ${item.price} &nbsp;Quantity:{item.Quantity}</p>
                            </>))}
                            <p>Total Amount: ${total}</p>
                        </>)
                           :                                
                        (<p>No item available.</p>)
                }
            </div>
        
      </>
    
  );
}

export default Checkout;