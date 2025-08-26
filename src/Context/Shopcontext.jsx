import React, { createContext, useState } from 'react';
import all_product from '../assets/all_product.js'
import CartItems from '../components/cartItems/CartItems.jsx'

export const Shopcontext = createContext(null);
const getDefaultcart = () => {
    let cart = {};
    for (let product of all_product) {
        cart[product.id] = 0;
    }
    return cart;
}

const ShopcontextProvider = (props) => {
    const [cartItems, setCartItems] = useState(getDefaultcart)

    const addTocart = (itemId) => {
        setCartItems((prev) => ({
            ...prev,
            [itemId]: prev[itemId] + 1,
        }));
    };
    const removeFromCart = (itemId) => {
        setCartItems((prev) => (
            { ...prev, [itemId]: prev[itemId - 1] }
        ))
    }
    const getTotalCartAmount = () => {
        let totalAmount = 0;
        for (const item in cartItems) {
            if (cartItems[item] > 0) {
                let itemInfo = all_product.find((product) => product.id === Number(item))
                totalAmount += itemInfo.new_price * cartItems[item];
            }

        }
        return totalAmount;
    }
    const getTotalCartItems = () => {
        let totalItems = 0;
        for (const item in cartItems) {
            totalItems += cartItems[item];
        }
        return totalItems;
    };
    const contextValue = { all_product, cartItems, addTocart, removeFromCart, getTotalCartAmount, getTotalCartItems };

    return (
        <Shopcontext.Provider value={contextValue}>
            {props.children}
        </Shopcontext.Provider>
    )
}
export default ShopcontextProvider;