import React from "react";

const PaymentPage = () => {
  const handlePayment = () => {
    const options = {
      key: "rzp_test_1234567890abcdef", // Razorpay Test Key (frontend me use kar sakte ho for learning)
      amount: 50000, // paise me (50000 = ₹500)
      currency: "INR",
      name: "MyStore",
      description: "Test Transaction",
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
    <div className="flex flex-col items-center mt-10">
      <h2 className="text-xl font-bold mb-4">Proceed to Payment</h2>
      <button
        onClick={handlePayment}
        className="bg-green-600 text-white px-6 py-2 rounded"
      >
        Pay Now
      </button>
    </div>
  );
};

export default PaymentPage;
