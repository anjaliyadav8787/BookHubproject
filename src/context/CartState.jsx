  import React, { useEffect, useState } from 'react'
  import CartContext from './CartContext'

  const CartState = ({ children }) => {
    const [cartdataArr, setcartdataArr] = useState(() => {
      const saved = localStorage.getItem("cartdataArr")
      return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
      localStorage.setItem('cartdataArr', JSON.stringify(cartdataArr))
    }, [cartdataArr])

    const addToCart = (book) => {
      // Immutable copy with quantity
      const newBook = { ...book, quantity: 1 }
   
      // Check if already in cart
      let find = cartdataArr.find((ele) => ele.id === newBook.id)

      if (find) {
        alert('Item already added')
      } else {
        setcartdataArr([...cartdataArr, newBook])
        alert('Item added successfully')
      }
    }

    return (
      <CartContext.Provider value={{ cartdataArr, addToCart }}>
        {children}
      </CartContext.Provider>
    )
  }

  export default CartState
