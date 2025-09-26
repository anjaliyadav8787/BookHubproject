
import React, { useContext } from "react";
import CartContext from "../context/CartContext";
import BuyNowContext from "../context/BuyNowContext";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const { cartdataArr } = useContext(CartContext);
  const { setBuyNowItem } = useContext(BuyNowContext);
  const navigate = useNavigate();

  const handleBuyNow = (book) => {
    setBuyNowItem(book);
    navigate("/buynow");
  };

  return (
    <div className="p-4 sm:p-6">
      {/* Heading */}
      <h1 className="text-center text-3xl sm:text-5xl md:text-6xl text-red-700 font-bold mb-8">
        Cart
      </h1>

      {/* Responsive Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 w-[95%] mx-auto">
        {cartdataArr.length === 0 ? (
          <h2 className="col-span-full text-center text-lg sm:text-xl text-gray-600">
            Your cart is empty 🛒
          </h2>
        ) : (
          cartdataArr.map((book, i) => {
            const isFromHome = !!book.volumeInfo;

            return (
              <div
                key={i}
                className="bg-gray-100 shadow-md rounded-xl p-4 flex flex-col items-center gap-4 border hover:shadow-lg transition"
              >
                {/* Image */}
                <img
                  src={
                    isFromHome
                      ? book.volumeInfo.imageLinks?.thumbnail
                      : book.image
                  }
                  alt={isFromHome ? book.volumeInfo.title : book.title}
                  className="w-[140px] h-[200px] sm:w-[160px] sm:h-[220px] md:w-[180px] md:h-[240px] object-contain"
                />

                {/* Text */}
                <div className="text-center px-2">
                  <h2 className="font-bold text-base sm:text-lg md:text-xl">
                    {isFromHome ? book.volumeInfo.title : book.title}
                  </h2>
                  <p className="text-gray-500 text-sm sm:text-base mt-1">
                    {isFromHome
                      ? book.volumeInfo.categories?.join(", ")
                      : book.category}
                  </p>
                  {!isFromHome && (
                    <p className="text-gray-700 text-sm sm:text-base mt-1">
                      Price: {book.price} INR
                    </p>
                  )}
                </div>

                {/* Button */}
                <button
                  onClick={() => handleBuyNow(book)}
                  className="bg-red-800 text-white px-5 py-2 rounded-lg font-semibold hover:bg-red-700 transition w-full sm:w-auto"
                >
                  Buy Now
                </button>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default Cart;
