import React, { useContext } from "react";
import BuyNowContext from "../context/BuyNowContext";

const BuyNow = () => {
  const { buyNowItem } = useContext(BuyNowContext);

  if (!buyNowItem) {
    return (
      <h1 className="text-center text-xl sm:text-2xl mt-10">
        No item selected
      </h1>
    );
  }

  const isFromHome = !!buyNowItem.volumeInfo;

  // ✅ Razorpay payment handler
  const handlePayment = () => {
    const options = {
      key: "rzp_test_1234567890abcdef", // apna Razorpay test key
      amount: (!isFromHome ? buyNowItem.price * 100 : 50000), // paise me (100 = ₹1)
      currency: "INR",
      name: "MyStore",
      description: "Book Purchase",
      image: "https://yourstore.com/logo.png",
      handler: function (response) {
        alert("Payment Successful! Payment ID: " + response.razorpay_payment_id);
      },
      prefill: {
        name: "Anjali",
        email: "anjali@example.com",
        contact: "9999999999",
      },
      theme: {
        color: "#3399cc",
      },
    };

    const rzp1 = new window.Razorpay(options);
    rzp1.open();
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] w-full max-w-[500px] px-4 sm:px-6 md:px-8 m-auto">
      {/* Image */}
      <img
        src={
          isFromHome
            ? buyNowItem.volumeInfo.imageLinks?.thumbnail
            : buyNowItem.image
        }
        alt={isFromHome ? buyNowItem.volumeInfo.title : buyNowItem.title}
        className="w-[150px] h-[200px] sm:w-[200px] sm:h-[250px] object-contain"
      />

      {/* Title */}
      <h2 className="font-bold text-lg sm:text-2xl text-center mt-4">
        {isFromHome ? buyNowItem.volumeInfo.title : buyNowItem.title}
      </h2>

      {/* Category */}
      <p className="text-gray-500 text-sm sm:text-base mt-2 text-center">
        {isFromHome
          ? buyNowItem.volumeInfo.categories?.join(", ")
          : buyNowItem.category}
      </p>

      {/* Price (only for local books) */}
      {!isFromHome && (
        <p className="text-gray-700 text-base sm:text-lg mt-2">
          Price: {buyNowItem.price} INR
        </p>
      )}

      {/* ✅ Payment Button */}
      <button
        onClick={handlePayment}
        className="mt-6 w-full sm:w-auto bg-green-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-green-700 transition"
      >
        Proceed to Payment
      </button>
    </div>
  );
};

export default BuyNow;
