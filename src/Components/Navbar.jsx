import React from "react";

const Navbar = () => {
  return (
    <div className="flex justify-between items-center px-4 md:px-8 lg:px-16 py-3">
      {/* Logo */}
      <div
        className="text-[#E50914] font-netflixLogo font-extrabold 
                      text-2xl md:text-4xl lg:text-5xl 
                       origin-left tracking-widest "
      >
        NETFLIX
      </div>

      {/* Right */}
      <div className="flex items-center gap-2 md:gap-4">
        <select
          className="bg-black text-white border border-gray-500 rounded-sm 
                           px-2 md:px-4 py-1 md:py-1.5 text-xs md:text-sm lg:text-base "
        >
          <option className="bg-white text-black" value="english">
            English
          </option>
          <option className="bg-white text-black" value="hindi">
            हिंदी
          </option>
        </select>

        <button
          className="bg-[#E50914] hover:bg-[#B20710] transition
                           font-semibold px-3 md:px-4 py-1 md:py-1.5
                           text-white text-xs md:text-sm lg:text-base rounded-sm cursor-pointer outline-none"
        >
          Sign In
        </button>
      </div>
    </div>
  );
};

export default Navbar;

// import React from "react";

// const Navbar = () => {
//   return (
//    <div>
//       {/* Navbar */}
//       <div className="flex justify-between items-center">
//         {/* NETFLIX Logo */}

//         <div className="text-[#E50914] font-semibold  font-netflixLogo text-2xl md:text-3xl lg:text-5xl letter-spacing-0 m-3 lg:ml-15  ">
//           NETFLIX
//         </div>

//         {/* navbar Right side */}
//         <div className="flex items-center gap-2 m-2 md:gap-4 lg:gap-6 lg:mr-20">
//           {/* <div className="mt-3"> */}
//           <select className="bg-black text-white  border  border-gray-500 rounded-sm px-2 md:px-4 lg:px-8 py-1 text-xm md:text-sm lg:text-lg">
//             <option className="bg-white text-xs md:text-base lg:text-lg text-black " value="english">
//               English
//             </option>
//             <option className="bg-white text-xs md:text-base lg:text-lg text-black" value="hindi">
//               हिंदी
//             </option>
//           </select>
//           {/* </div> */}

//           <button className="bg-red-700 hover:bg-red-800 font-semibold  px-3 py-1 md:px-4 lg:px-6   text-white text-xs md:text-sm lg:text-lg rounded-sm cursor-pointer outline-none">
//             Sign In{" "}
//           </button>
//         </div>

// </div>

//     </div>
//   );
// };

// export default Navbar;
