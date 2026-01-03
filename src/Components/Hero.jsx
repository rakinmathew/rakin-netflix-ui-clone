import React from "react";

const Hero = () => {
  return (
    
    <div className="w-full flex justify-center">
     
      <div className="flex flex-col items-center text-center mt-24 md:mt-32 w-full max-w-3xl mx-auto px-2">
        
        
        <h1 className="text-white font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight">
          <span className="block">Unlimited movies,</span>
          <span className="block">shows, and more</span>
        </h1>

        <p className="mt-5 text-sm sm:text-base md:text-xl text-white/90">
          Starts at ₹149. Cancel at any time.
        </p>

        <p className="mt-6 text-sm sm:text-base text-white/90">
          Ready to watch? Enter your email to create or restart your membership.
        </p>

        <div className="mt-6 flex flex-col sm:flex-row items-center gap-3 w-full max-w-xl">
          <input
            type="email"
            placeholder="Email address"
            className="w-full flex-1 px-4 py-3 bg-black/70 border border-gray-600 rounded 
                       text-white placeholder-gray-400 outline-none text-sm md:text-base 
                       focus:border-white"
          />

          <button
            className="w-[50%] sm:w-auto bg-[#E50914] hover:bg-[#B20710] transition
                       text-white font-semibold px-6 md:px-8 py-3 rounded 
                       text-sm md:text-base lg:text-xl flex items-center justify-center gap-2 cursor-pointer"
          >
            Get Started <span className="text-2xl">›</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;










//! ith last add cheyanam

// import React from "react";
// import Navbar from "./Navbar";
// import bgimage from "../assets/bgimage.jpg";

// const Hero = () => {
//   return (
//     <div className="relative min-h-[90vh] w-full">

//       {/* Background Image */}
//       <div
//         className="absolute inset-0 bg-cover bg-center"
//         style={{ backgroundImage: `url(${bgimage})` }}
//       ></div>

//       {/* Overlay */}
//       <div className="absolute inset-0 bg-black/70"></div>

//       {/* Content */}
//       <div className="relative z-10">

//         {/* Navbar */}
//         <Navbar />

//         {/* Hero Content */}
//         <div className="flex flex-col items-center text-center 
//                         mt-24 md:mt-32 
//                         w-full max-w-3xl mx-auto px-2">

//           <h1 className="text-white font-extrabold 
//                          text-3xl sm:text-4xl md:text-5xl lg:text-6xl 
//                          leading-tight">
//             <span className="block">Unlimited movies,</span>
//             <span className="block">shows, and more</span>
//           </h1>

//           <p className="mt-5 text-sm sm:text-base md:text-xl text-white/90">
//             Starts at ₹149. Cancel at any time.
//           </p>

//           <p className="mt-6 text-sm sm:text-base text-white/90">
//             Ready to watch? Enter your email to create or restart your membership.
//           </p>

//           <div className="mt-6 flex flex-col sm:flex-row items-center 
//                           gap-3 w-full max-w-xl">
//             <input
//               type="email"
//               placeholder="Email address"
//               className="w-full flex-1 px-4 py-3 bg-black/70 
//                          border border-gray-600 rounded 
//                          text-white placeholder-gray-400 outline-none 
//                          text-sm md:text-base focus:border-white"
//             />

//             <button
//               className="w-[50%] sm:w-auto bg-[#E50914] hover:bg-[#B20710] transition
//                          text-white font-semibold px-6 md:px-8 py-3 rounded 
//                          text-sm md:text-base lg:text-xl 
//                          flex items-center justify-center gap-2 cursor-pointer"
//             >
//               Get Started <span className="text-2xl">›</span>
//             </button>
//           </div>

//         </div>
//       </div>
//     </div>
//   );
// };

// export default Hero;












