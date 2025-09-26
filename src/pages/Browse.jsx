
import React, { useState, useEffect, useContext } from "react";
import image1 from '../assets/Timage1.jpeg'
import image2 from '../assets/Tiamge2.jpeg'
import image3 from '../assets/Timage3.jpeg'
import image4 from '../assets/Timage4.jpeg'
import image5 from '../assets/Timage5.jpeg'
import image6 from '../assets/Timage6.jpeg'
import image7 from '../assets/Timage7.jpeg'
import image8 from '../assets/Timage8.jpeg'
import image9 from '../assets/Timage9.jpeg'
import image10 from '../assets/Timage10.jpeg'
import image11 from '../assets/Timage11.jpeg'
import image12 from '../assets/Timage12.jpeg'
import image13 from '../assets/Timage13.jpeg'
import image14 from '../assets/Timage14.jpeg'
import image15 from '../assets/Timage15.jpeg'
import image16 from '../assets/Timage16.jpeg'
import image17 from '../assets/Timage17.jpeg'
import image18 from '../assets/Timage18.jpeg'
import image19 from '../assets/Cimage1.jpeg'
import image20 from '../assets/Cimage2.jpeg'
import image21 from '../assets/Cimage3.png'
import image22 from '../assets/Cimage4.jpeg'
import image23 from '../assets/Cimage5.jpeg'
import image24 from '../assets/Cimage6.jpeg'
import image25 from '../assets/Cimage7.jpeg'
import image26 from '../assets/Cimage8.jpeg'
import image27 from '../assets/Cimage9.jpeg'
import image28 from '../assets/Cimage10.jpeg'
import image29 from '../assets/Cimage11.jpeg'
import image30 from '../assets/Cimage15.jpeg'
import image31 from '../assets/Cimage12.jpeg'
import image32 from '../assets/Cimage13.jpeg'
import image33 from '../assets/Cimage14.jpeg'
import image34 from '../assets/Cimage15.jpeg'
import CartContext from "../context/CartContext";
import SearchContext from "../context/SearchContext";

const booksData = [
  {
    id: 1,
    title: "Know Your World: Trending & Emerging Facts",
    author: "Dr Talam Har Neelam",
    category: "Trending books",
    price: 210,
    image: image1
  },
  {
    id: 2,
    title: "Nonlinear Trending Time Series: Theory And Practice",
    author: "Li Chen,Jiti Gao,Farshid Vahid",
    category: "Trending books",
    price: 210,
    image: image2
  },
  {
    id: 3,
    title: "Co-trending: A Statistical System Analysis of Economic Trends",
    author: "M. Hatanaka,H. Yamada",
    category: "Trending books",
    price: 210,
    image: image3
  },
  {
    id: 4,
    title: "PARAPSYCHOLOGY TRENDING TOWARDS CAUSAL RESEARCH",
    author: "NARESH KUMAR",
    category: "Trending books",
    price: 210,
    image: image4
  },
  {
    id: 5,
    title: "Trending Topics in Multiple Sclerosis",
    author: "Alina Gonzalez-Quevedo",
    category: "Trending books",
    price: 210,
    image: image5
  },
  {
    id: 6,
    title: "What’s Trending in Canadian Politics?",
    author: "Mireille Lalancette,Vincent Raynauld,Erin Crandall",
    category: "Trending books",
    price: 210,
    image: image6
  },
  {
    id: 7,
    title: "React and React Native",
    author: "Adam Boduch,Roy Derks",
    category: "Trending books",
    price: 210,
    image: image7
  },
  {
    id: 8,
    title: "Organic Reaction Mechanisms",
    author: "Michael Edenborough",
    category: "Trending books",
    price: 210,
    image: image8
  },
  {
    id: 9,
    title: "Recent Applications of Selected Name Reactions in the Total Synthesis of Alkaloids",
    author: "Majid M. Heravi,Vahideh Zadsirjan",
    category: "Trending books",
    price: 210,
    image: image9
  },
  {
    id: 10,
    title: "Alkali-aggregate Reaction in Concrete Roads and Bridges",
    author: "Graham West",
    category: "Trending books",
    price: 210,
    image: image10
  },
  {
    id: 11,
    title: "Silica Glass and Its Application",
    author: "I. Fanderlik",
    category: "Trending books",
    price: 210,
    image: image11
  },
  {
    id: 12,
    title: "Addition and Elimination Reactions of Aliphatic Compounds",
    author: "C.H. Bamford,R.G. Compton,C.F.H. Tipper†",
    category: "Trending books",
    price: 210,
    image: image12
  },
  {
    id: 13,
    title: "Chemical Reaction Engineering",
    author: "L.K. Doraiswamy,Deniz Uner",
    category: "Trending books",
    price: 210,
    image: image13
  },
  {
    id: 14,
    title: "Experimental Methods in Kinetic Studies",
    author: "Bohdan Wojciechowski,Norman Rice",
    category: "Trending books",
    price: 210,
    image: image14
  },
  {
    id: 15,
    title: "HTML for the World Wide Web",
    author: "Elizabeth Castro",
    category: "Trending books",
    price: 210,
    image: image15
  },
  {
    id: 16,
    title: "Mastering HTML and XHTML",
    author: "Deborah S. Ray,Eric J. Ray",
    category: "Trending books",
    price: 210,
    image: image16
  },
  {
    id: 17,
    title: "HTML",
    author: "Thomas A. Powell",
    category: "Trending books",
    price: 210,
    image: image17
  },
  {
    id: 18,
    title: "Building iPhone Apps with HTML, CSS, and JavaScript",
    author: "Jonathan Stark",
    category: "Trending books",
    price: 210,
    image: image18
  },
  // Classic books
  {
    id: 19,
    title: "Writing and Producing Radio Dramas",
    category: "Classic book",
    price: 210,
    image: image19
  },
  {
    id: 20,
    title: "Drama and Traditional Story for the Early",
    category: "Classic book",
    price: 210,
    image: image20
  },
  {
    id: 21,
    title: "Library of Congress Subject Headings",
    category: "Classic book",
    price: 210,
    image: image21
  },
  {
    id: 22,
    title: "Hub Hermans,W. E. Krul,Hans van Maanen",
    category: "Classic book",
    price: 210,
    image: image22
  },
  {
    id: 23,
    title: "Anglicising Romance",
    category: "Classic book",
    price: 210,
    image: image23
  },
  {
    id: 24,
    title: "Romance Writing",
    category: "Classic book",
    price: 210,
    image: image24
  },
  {
    id: 25,
    title: "The Ancient Romances",
    category: "Classic book",
    price: 210,
    image: image25
  },
  {
    id: 26,
    title: "Nine Medieval Romances of Magic",
    category: "Classic book",
    price: 210,
    image: image26
  },
  {
    id: 27,
    title: "The Cambridge History of English Poetry",
    category: "Classic book",
    price: 210,
    image: image27
  },
  {
    id: 28,
    title: "Novel Definitions",
    category: "Classic book",
    price: 210,
    image: image28
  },
  {
    id: 29,
    title: "Historical Linguistics 2005",
    category: "Classic book",
    price: 210,
    image: image29
  },
  {
    id: 30,
    title: "Soil Survey",
    category: "Classic book",
    price: 210,
    image: image30
  },
  {
    id: 31,
    title: "Actions, Norms, Values",
    category: "Classic book",
    price: 210,
    image: image31
  },
  {
    id: 32,
    title: "Third Language Acquisition and Universal Grammar",
    category: "Classic book",
    price: 210,
    image: image32
  },
  {
    id: 33,
    title: "The Cambridge Handbook of Class Actions",
    category: "Classic book",
    price: 210,
    image: image33
  }
];

function Browse({ filter }) {
  const [books, setBooks] = useState([]);
  const { addToCart } = useContext(CartContext);
  const { searchText } = useContext(SearchContext);

  useEffect(() => {
    setBooks(booksData);
  }, []);

  const filteredBooks = books.filter(book => {
    const matchesSearch =
      book.title.toLowerCase().includes(searchText.toLowerCase()) ||
      (book.author && book.author.toLowerCase().includes(searchText.toLowerCase())) ||
      book.category.toLowerCase().includes(searchText.toLowerCase());

    const matchesCategory = filter ? book.category === filter : true;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 px-5 mt-8 w-full">
      {filteredBooks.map((book) => (
        <div
          key={book.id}
          className="flex flex-col items-center justify-between w-full max-w-[300px] h-[420px] bg-white rounded-lg px-4 py-3 border border-gray-300 shadow-sm"
        >
          <img
            src={book.image}
            alt={book.title}
            className="w-[170px] h-[180px] object-contain"
          />
          <h3 className="font-bold text-center text-sm mt-2">{book.title}</h3>
          <p className="font-semibold text-sm">
            <strong>Author:</strong> {book.author || "N/A"}
          </p>
          <p className="text-sm">
            <strong>Category:</strong> {book.category}
          </p>
          <p className="text-sm">
            <strong>Price:</strong> {book.price} INR
          </p>
          <button
            onClick={() => addToCart(book)}
            className="mt-3 px-4 py-2 bg-red-600 rounded-lg text-white text-sm hover:bg-red-700 transition"
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}

export default Browse;
