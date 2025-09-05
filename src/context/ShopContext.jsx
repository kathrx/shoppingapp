import React, { createContext, useState, useEffect } from 'react';
import {useNavigate } from 'react-router-dom'
import Products from '../Data/Products'
import Product from '../pages/Shop/Product'
import Shop from '../pages/Shop/Shop'

const ShopContext = createContext(null);

function GetDefaultCart(){
    let cart = {};
    for (let i = 1; i < Products.length + 1; i++) {
        cart[i] = 0;
    }
    return cart;
}

export const ShopContextProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState(GetDefaultCart);
    const [checkoutItems, setCheckoutItems] = useState({});
    const navigate = useNavigate();

    useEffect(() => {
        const data = localStorage.getItem('shoppingCart') ? JSON.parse(localStorage.getItem('shoppingCart')): GetDefaultCart;
        setCartItems(data);

    },[])

    const addToCart = (itemId) => {
        const newItems = { ...cartItems, [itemId]: cartItems[itemId] + 1 };
        //setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }));
        setCartItems(newItems);
        localStorage.setItem("shoppingCart", JSON.stringify(newItems));
        console.log(JSON.stringify(newItems));
    };

    const removeFromCart = (itemId) => {
        const newItems = { ...cartItems, [itemId]: cartItems[itemId] -1 };
        // setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] - 1 }));
        setCartItems(newItems);
        localStorage.setItem("shoppingCart", JSON.stringigy(newItems));
    };
    const updateCart = (itemId, newValue) => {
        const newItems = { ...cartItems, [itemId]: newValue};
        //setCartItems((prev) => ({ ...prev, [itemId]: newValue }));
        setCartItems(newItems);
        localStorage.setItem("shoppingCart", JSON.stringify(newItems));
    };
    const getTotalCartAmount = ()=>{
        let tot = 0;
        for (const cartItem in cartItems) {
            if (cartItems[cartItem] > 0) {
                let minfo = Products.find(product => product.id == cartItem);
                tot = tot + minfo.price * cartItems[cartItem];
            }
        }
        return tot;
    }

    const checkout = () => {
        
        const newItems = Products.filter(item => (cartItems[item.id] > 0));
        
        const newItems2 = newItems.map(item => {
            // Create a new object for each item to avoid direct mutation
            return {
                ...item, // Spread existing properties
                Quantity:  cartItems[item.id] // Add a new 'quantity' property
            };
        });

        setCheckoutItems(newItems2);
        localStorage.removeItem('shoppingCart');
        const newcart = GetDefaultCart();
        setCartItems(newcart);
        navigate('/Checkout');
        console.log("checkout");
    }
    const contextValue = { cartItems, setCartItems, addToCart, removeFromCart, updateCart, getTotalCartAmount, checkout, checkoutItems };
    
    return (
        <>
        <ShopContext.Provider value = { contextValue } > { children }</ShopContext.Provider >
        </>
  );
}

export default ShopContext;

