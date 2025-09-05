import React from 'react';
import Products from '../../Data/Products'
import Product from './Product'
import '../../App.css'

const Shop = () => { 
    return (
      <>
            <div className="shopTitle">
                <h3> Earring Shop</h3>
                <div className="products">
                    {Products.map(productItem => (
                        <Product data={productItem} />
                    ))}
                </div>
            </div>
    </>
  );
}

export default Shop;