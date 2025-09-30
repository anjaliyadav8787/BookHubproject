import React, { useContext, useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import CartContext from "../context/CartContext";

const ExploreMore = () => {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  useEffect(() => {
    const getBook = async () => {
      const res = await fetch(
        `https://www.googleapis.com/books/v1/volumes/${id}`
      );
      const data = await res.json();
      setBook(data);
    };
    getBook();
  }, [id]);

  if (!book)
    return (
      <p className="text-center mt-10 text-lg sm:text-xl">Loading...</p>
    );

  const handleaddToCart = () => {
    addToCart(book);
    navigate("/cart");
  };

  return (
    <div className="flex flex-col lg:flex-row justify-center items-start gap-6 px-4 sm:px-8 lg:px-12 py-10">
      {/* Book Details Section */}
      <div className="border-2 bg-[#e7e6e0] w-full lg:w-[30%]  rounded-lg shadow-md p-5 sm:p-8">
        <h1 className="text-2xl sm:text-3xl lg:text-2xl text-red-600 font-bold text-center">
          {book.volumeInfo.title}
        </h1>

        <img src={book.volumeInfo.imageLinks?.thumbnail} alt={book.volumeInfo.title}
          className="h-[200px] sm:h-[300px] lg:h-[220px] w-auto m-auto mt-6 rounded-lg shadow"
        />

        <div className="mt-6 space-y-3 text-sm sm:text-base md:text-lg px-1 sm:px-4">
          <h2>
            <span className="font-bold">Book: </span>
            {book.volumeInfo.authors?.join(", ")}
          </h2>
          {/* <p>
            <span className="font-bold">Categories: </span>
            {book.volumeInfo.categories}
          </p> */}
          <p>
            <span className="font-bold">Language: </span>
            {book.volumeInfo.language}
          </p>
          <p>
            <span className="font-bold">Authors: </span>
            {book.volumeInfo.authors?.join(", ")}
          </p>
          <p>
            <span className="font-bold">Published Date: </span>
            {book.volumeInfo.publishedDate}
          </p>
          <p>
            <span className="font-bold">Page Count: </span>
            {book.volumeInfo.pageCount}
          </p>
          {/* <p>
            <span className="font-bold">Publisher: </span>
            {book.volumeInfo.publisher}
          </p> */}
          <p>
            <span className="font-bold">Print Type: </span>
            {book.volumeInfo.printType}
          </p>
          {/* <p>
            <span className="font-bold">Maturity Rating: </span>
            {book.volumeInfo.maturityRating}
          </p> */}
          {/* <p>
            <span className="font-bold">Content Version: </span>
            {book.volumeInfo.contentVersion}
          </p> */}
          {/* <p className="leading-relaxed">
            <span className="font-bold">Description: </span>
            {book.volumeInfo.description}
          </p> */}
        </div>
      </div>

      {/* Buy Box Section */}
      <div className="w-full lg:w-1/3 bg-black text-white rounded-2xl shadow-md p-6 flex flex-col justify-between">
        <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-6">
          Buy new:--
        </h1>

        <div className="flex flex-col gap-4 mt-6">
          <button
            onClick={handleaddToCart}
            className="w-full py-2 sm:py-3 text-base sm:text-lg lg:text-xl bg-red-600 rounded-xl font-semibold hover:bg-red-700 transition"
          >
            Add To Cart
          </button>

          <Link
            to="/buynow"
            className="w-full py-2 sm:py-3 text-base sm:text-lg lg:text-xl bg-red-600 rounded-xl font-semibold text-center hover:bg-red-700 transition"
          >
            Buy Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ExploreMore;
