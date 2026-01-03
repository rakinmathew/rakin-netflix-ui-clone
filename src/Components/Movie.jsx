import React from "react";
import image1 from "../assets/image1.webp";
import image2 from "../assets/image2.webp";
import image3 from "../assets/image3.webp";
import image4 from "../assets/image4.webp";
import image5 from "../assets/image5.webp";
import image6 from "../assets/image6.webp";
import image7 from "../assets/image7.webp";
import image8 from "../assets/image8.webp";
import image9 from "../assets/image9.webp";
import image10 from "../assets/image10.webp";

const Movie = () => {
  const movies = [
    {
      id: 1,
      url: image1,
    },
    {
      id: 2,
      url: image2,
    },
    {
      id: 3,
      url: image3,
    },
    {
      id: 4,
      url: image4,
    },
    {
      id: 5,
      url: image5,
    },
    {
      id: 6,
      url: image6,
    },
    {
      "id" : 7,
      "url" : image7
    },
    {
      "id" : 8,
      "url" : image8
    },
    {
      "id" : 9,
      "url" : image9
    },
    {
      "id" : 10,
      "url" : image10
    },
  ];

  return (
    <div className="py-10 mt-16 md:mt-24 lg:mt-32  ">
      {/* Section Title */}
      <div>
        <h1 className="font-semibold ml-8 md:ml-8 lg:ml-10 text-lg sm:text-xl md:text-2xl text-white">
          Trending Now
        </h1>
      </div>

      {/* Trending  Movies Row */}
      <div className=" mt-0 md:mt-2  flex gap-3 md:gap-5 px-4 md:px-8 lg:px-10  overflow-x-auto overflow-y-hidden 
                   scroll-smooth hide-scrollbar">
        {movies.map((movie, index) => {
          return ( 
            <div
              key={index}
              className="p-1 md:p-2 relative ml-1 md:ml-1 lg:ml-3  hover:scale-105 transition-transform cursor-pointer"
            >
              <img
                className=" rounded-2xl ml-0 md:ml-0.5    min-w-[100px] md:min-w-[100px] lg:min-w-[200px] mt-0"
                src={movie.url}
                alt=""
              />
              <div className="font-extrabold absolute bottom-0 -left-4 sm:-left-5 text-5xl sm:text-6xl  md:text-7xl lg:text-9xl  drop-shadow-xl text-stroke-white ">
                {movie.id}
              </div>
                </div>
          );
        })}
      </div>
    </div>
  );
};

export default Movie;
