// import React, { useEffect, useState } from 'react'
// import { Link } from 'react-router-dom';
// import Slider from 'react-slick'
// import "slick-carousel/slick/slick.css"; 
// import "slick-carousel/slick/slick-theme.css";
// import image1 from '../assets/photo-2.avif'
// import image2 from '../assets/photo-1.avif'
// import image3 from '../assets/photo-3.avif'
// import image4 from '../assets/photo-4.avif'


// const Home = () => {
//     const[book,setbook]=useState([])
//     // console.log(book)
//      const getdata=async()=>{
//     let res=await fetch("https://www.googleapis.com/books/v1/volumes?q=subject:programming&maxResults=30&orderBy=relevance")
//     let data =await res.json()
//     console.log(data)
//     setbook(data.items)
//  }
// useEffect(()=>{
//     getdata()
// },[])

//  const settings = {
//     infinite: true,
//     slidesToShow: 1,
//     slidesToScroll: 1,
//     autoplay: true,
//     speed: 6000,
//     autoplaySpeed: 6000,
//     cssEase: "linear"
//   };

//   return (

//     <div>

// <div className='overflow-hidden '>
//          <Slider {...settings} className=' mt-10  '>
//            <div className='  '>
//           <img className='h-[65vh] w-full rounded-bl-[430px] rounded-tr-[430px]  rounded-r-[20px] px-[30px] ' src={image1} alt=""  />
    
//          </div> 
//          <div>
//          <img className='h-[65vh] w-full rounded-bl-[400px] rounded-tr-[420px]  rounded-r-[20px] px-[50px] '  src={image2} alt="" />
         
//          </div>
//            <div>
//            <img className='h-[65vh] w-full rounded-bl-[400px] rounded-tr-[420px]  rounded-r-[20px] px-[50px] '  src={image3} alt="" />
           
//          </div> 

//           <div> 
//            <img className='h-[65vh] w-full rounded-bl-[400px] rounded-tr-[420px]  rounded-r-[20px] px-[30px] '  src={image4} alt="" />
           
//          </div> 

//       </Slider>
//     </div>

//     <div className=' px-5 py-2 mt-10 '>
//    <div className='grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-5 lg:gap-8  '>
// {
//     book.map((ele,i)=>{
//         return <div key={ele.id} className='relative  group rounded-lg py-2 bg-white shadow-2xl flex flex-col justify-center w-[320px] sm:max-w-[220px] md:max-w-[250px] lg:w-[300px]  m-auto  '>
//             {/* <div className=' '>  */}
//         <img className='w-[150px]  lg:w-[200px] m-auto rounded-[5px] ' src={ele.volumeInfo.imageLinks?.thumbnail} alt="" />
//         <div className='ml-10'>
//  <h1 className='mt-3 text-[10px] '> <span className='font-semibold text-[15px] lg:text-[20px] '>Categories:-</span> {ele.volumeInfo.categories}</h1>
// {/* <h1> <span className='font-semibold text-[20px] '>Title:-</span> {ele.volumeInfo.title}</h1> */}
// {/* <h1> <span className='font-semibold text-[20px] '>Description:-</span> {ele.volumeInfo.description}</h1> */}
// <h1><span className='font-semibold text-[15px] lg:text-[20px] '>Language:-</span> {ele.volumeInfo.language}</h1>
 
// <div className='py-3 mt-3'>
// <Link to={`/explore/${ele.id}`} className='px-2 py-1 lg:px-4 lg:py-3  bg-red-700 text-white rounded-2xl ml-5 font-semibold text-[12px] lg:text-[20px] relative z-10 '> Explore More</Link>
// </div>
// <span className="absolute bottom-0 tom-0 left-0 w-10 h-10 border-l-3 border-b-3 border-red-500 transition-all duration-300 group-hover:w-full group-hover:h-full group-hover:border ">
//   </span>
//   <span className="absolute top-0 right-0 w-10 h-10 border-l-3 border-b-3 border-red-500 
//                transition-all duration-300 group-hover:w-full group-hover:h-full group-hover:border  rotate-180 ">
//   </span>

// </div>
//             </div>
//         //  </div>
//     })
// }

//    </div>
        
//      </div>
//      </div>
//   )
// }

// export default Home

// import React, { useEffect, useState } from 'react'
// import { Link } from 'react-router-dom';
// import Slider from 'react-slick'
// import "slick-carousel/slick/slick.css"; 
// import "slick-carousel/slick/slick-theme.css";
// import image1 from '../assets/photo-2.avif'
// import image2 from '../assets/photo-1.avif'
// import image3 from '../assets/photo-3.avif'
// import image4 from '../assets/photo-4.avif'
// import SearchContext from "../context/SearchContext";
// import { useContext } from 'react';
// const Home = () => {
//   const [book, setBook] = useState([])
//   const { searchText } = useContext(SearchContext);
//   const getdata = async () => {
//   let res = await fetch("https://www.googleapis.com/books/v1/volumes?q=subject:programming&maxResults=30&orderBy=relevance")
//   // https://www.googleapis.com/books/v1/volumes?q=subject:programming&maxResults=30&orderBy=relevance
//     let data = await res.json()
//     setBook(data.items)
//   }

//   useEffect(() => {
//     getdata()
//   }, [])

//  const filteredBooks = book.filter((ele) =>
//   (ele.volumeInfo.categories || []).some(category =>
//     category.toLowerCase().includes(searchText.toLowerCase())
//   )
// );



//   const settings = {
//     infinite: true,
//     slidesToShow: 1,
//     slidesToScroll: 1,
//     autoplay: true,
//     speed: 5000,
//     autoplaySpeed: 5000,
//     cssEase: "linear"
    
//   };

//   return (
//     <div className="w-full">
      
//       {/* Slider Section */}
//       <div className="overflow-hidden ">
//         <Slider {...settings} className="mt-5 shadow-2xl bg-gray-200 ">
//           {[image1, image2, image3, image4].map((img, i) => (
//             <div key={i}>
//               <img
//                 className="h-[40vh] sm:h-[50vh] md:h-[60vh] w-full  
//                            rounded-bl-[150px] sm:rounded-bl-[250px] md:rounded-bl-[400px] 
//                            rounded-tr-[150px] sm:rounded-tr-[250px] md:rounded-tr-[400px] 
//                            rounded-r-[20px] px-4 sm:px-8 md:px-12 object-cover"
//                 src={img}
//                 alt={`slide-${i}`}
//               />
//             </div>
//           ))}
//         </Slider>
//       </div>

//       {/* Books Grid */}
//       <div className="px-4 py-6 mt-10">
//         <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 lg:gap-8">
//           {filteredBooks.map((ele) => (
//             <div
//               key={ele.id}
//               className="relative group rounded-lg py-4 bg-white shadow-xl 
//                          flex flex-col justify-between w-full max-w-[200px] sm:max-w-[220px] md:max-w-[250px] lg:max-w-[270px] m-auto"
//             >
//               <img
//                 className="w-[90px] sm:w-[120px] md:w-[160px] lg:w-[200px] h-auto md:h-[200px] m-auto rounded-[5px] object-cover"
//                 src={ele.volumeInfo.imageLinks?.thumbnail}
//                 alt={ele.volumeInfo.title}
//               />
//               <div className="px-3 mt-3 text-center sm:text-left">
//                 <h1 className="text-[11px] sm:text-sm md:text-base">
//                   <span className="font-semibold text-[13px] sm:text-[16px] md:text-[18px] lg:text-[20px]">
//                     Categories:
//                   </span>{" "}
//                   {ele.volumeInfo.categories?.join(", ")}
//                 </h1>

//                 <h1 className="mt-1 text-[11px] sm:text-sm md:text-base">
//                   <span className="font-semibold text-[13px] sm:text-[16px] md:text-[18px] lg:text-[20px]">
//                     Language:
//                   </span>{" "}
//                   {ele.volumeInfo.language}
//                 </h1>

//                 <div className="py-3 mt-3 flex justify-center sm:justify-start">
//                   <Link
//                     to={`/explore/${ele.id}`}
//                     className="px-2 py-1 sm:px-3 sm:py-2 lg:px-4 lg:py-3 
//                                bg-red-700 text-white rounded-2xl 
//                                font-semibold text-[12px] sm:text-sm lg:text-[18px] 
//                                relative z-10"
//                   >
//                     Explore More
//                   </Link>
//                 </div>

//                 {/* Hover Borders */}
//                 <span className="absolute bottom-0 left-0 w-10 h-10 border-l-2 border-b-2 border-red-500 
//                                 transition-all duration-300 group-hover:w-full group-hover:h-full group-hover:border">
//                 </span>
//                 <span className="absolute top-0 right-0 w-10 h-10 border-l-2 border-b-2 border-red-500 
//                                 transition-all duration-300 group-hover:w-full group-hover:h-full group-hover:border rotate-180">
//                 </span>
//               </div>
//             </div>
//           ))} 
//         </div>
//       </div>
//     </div>
//   )
// }

// export default Home


import React, { useEffect, useState, useContext } from "react";
import { Link } from "react-router-dom";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import image1 from "../assets/photo-2.avif";
import image2 from "../assets/photo-1.avif";
import image3 from "../assets/photo-3.avif";
import image4 from "../assets/photo-4.avif";
import SearchContext from "../context/SearchContext";

const Home = () => {
  const [book, setBook] = useState([]);
  const { searchText } = useContext(SearchContext);

  // Data fetch
  const getData = async () => {
    let res = await fetch(
      "https://www.googleapis.com/books/v1/volumes?q=subject:programming&maxResults=30&orderBy=relevance"
    );
    let data = await res.json();
    setBook(data.items || []);
  };

  useEffect(() => {
    getData();
  }, []);

  // Filter books with search
  const filteredBooks = book.filter((ele) =>
    (ele.volumeInfo.categories || []).some((category) =>
      category.toLowerCase().includes(searchText.toLowerCase())
    )
  );

  // Slider settings
  const settings = {
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    speed: 5000,
    autoplaySpeed: 5000,
    cssEase: "linear",
  };

  return (
    <div className="w-full">
      {/* Slider Section */}
      <div className="overflow-hidden">
        <Slider {...settings} className="mt-5 shadow-2xl bg-gray-200">
          {[image1, image2, image3, image4].map((img, i) => (
            <div key={i}>
              <img
                className="h-[35vh] sm:h-[45vh] md:h-[60vh] w-full  
                           rounded-bl-[120px] sm:rounded-bl-[200px] md:rounded-bl-[350px] 
                           rounded-tr-[120px] sm:rounded-tr-[200px] md:rounded-tr-[350px] 
                           rounded-r-[15px] px-3 sm:px-6 md:px-12 object-cover"
                src={img}
                alt={`slide-${i}`}
              />
            </div>
          ))}
        </Slider>
      </div>

      {/* Books Grid */}
      <div className="px-3 sm:px-6 md:px-8 py-6 mt-10">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 lg:gap-8">
          {filteredBooks.map((ele) => (
            <div
              key={ele.id}
              className="relative group rounded-lg py-4 bg-white shadow-xl 
                         flex flex-col justify-between w-full max-w-[180px] sm:max-w-[200px] md:max-w-[240px] lg:max-w-[260px] m-auto"
            >
              {/* Book Image */}
              <img
                className="w-[90px] sm:w-[120px] md:w-[150px] lg:w-[180px] 
                           h-auto md:h-[220px] m-auto rounded-[5px] object-cover"
                src={ele.volumeInfo.imageLinks?.thumbnail}
                alt={ele.volumeInfo.title}
              />

              {/* Book Info */}
              <div className="px-3 mt-3 text-center sm:text-left">
                <h1 className="text-[11px] sm:text-sm md:text-base">
                  <span className="font-semibold text-[12px] sm:text-[15px] md:text-[18px] lg:text-[20px]">
                    Categories:
                  </span>{" "}
                  {ele.volumeInfo.categories?.join(", ")}
                </h1>

                <h1 className="mt-1 text-[11px] sm:text-sm md:text-base">
                  <span className="font-semibold text-[12px] sm:text-[15px] md:text-[18px] lg:text-[20px]">
                    Language:
                  </span>{" "}
                  {ele.volumeInfo.language}
                </h1>

                {/* Button */}
                <div className="py-3 mt-3 flex justify-center sm:justify-start">
                  <Link
                    to={`/explore/${ele.id}`}
                    className="px-2 py-1 sm:px-3 sm:py-2 lg:px-4 lg:py-3 
                               bg-red-700 text-white rounded-2xl 
                               font-semibold text-[11px] sm:text-sm lg:text-[18px] 
                               relative z-10 hover:bg-red-800 transition"
                  >
                    Explore More
                  </Link>
                </div>

                {/* Hover Borders */}
                <span className="absolute bottom-0 left-0 w-10 h-10 border-l-2 border-b-2 border-red-500 
                                transition-all duration-300 group-hover:w-full group-hover:h-full group-hover:border">
                </span>
                <span className="absolute top-0 right-0 w-10 h-10 border-l-2 border-b-2 border-red-500 
                                transition-all duration-300 group-hover:w-full group-hover:h-full group-hover:border rotate-180">
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;




