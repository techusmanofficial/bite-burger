import React, { createContext, useEffect, useState } from 'react';
import { food_list } from '../assets/frontend_assets/assets';

export const StoreContext = createContext();

const StoreContextProvider = (props)=>{

    
    const [cartItems, setCartItems] = useState({})
    

    const addToCart = (itemId) => {
        setCartItems((prev) => {
            // If the item is already in the cart, increase the count, otherwise set it to 1
            const newQuantity = (prev[itemId] || 0) + 1;
            return { ...prev, [itemId]: newQuantity };
        });
    };
    
    const removeToCart = (itemId) => {
        setCartItems((prev) => {
            // Only update if the item exists in the cart
            if (prev[itemId]) {
                const updatedCart = { ...prev };
                updatedCart[itemId] -= 1;
                if (updatedCart[itemId] <= 0) {
                    delete updatedCart[itemId]; // Remove the item if the quantity is 0 or less
                }
                return updatedCart;
            }
            return prev; // Return the current state if itemId is not in the cart
        });
    };

    useEffect(()=>{
        console.log(cartItems)
    },[cartItems])


    const contextValue = {
         food_list,
         cartItems,
         setCartItems,
         addToCart,
         removeToCart
    }
    return(
        <StoreContext.Provider value={contextValue}>
            {props.children}
        </StoreContext.Provider>
    )

}

export default StoreContextProvider
