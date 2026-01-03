import React from "react";

const NewsLetter = () => {
  return (
    <div className="py-10 px-4 flex flex-col items-center gap-5 ">
      {/* Heading */}
      <div>
        <p className="mt-6 text-center text-sm sm:text-base md:text-lg text-white max-w-2xl">
          Ready to watch? Enter your email to create or restart your membership.
        </p>
      </div>

      {/* Input and Button */}
      <div className="mt-6 flex flex-col sm:flex-row items-center gap-3 w-full max-w-xl">
        <input
          type="email"
          placeholder="Email address"
          className="w-full flex-1 px-4 py-3 bg-black border border-gray-600 rounded 
                       text-white placeholder-gray-400 outline-none text-sm md:text-base 
                       focus:border-white"
        />

        <button
          className="w-full sm:w-auto bg-[#E50914] hover:bg-[#B20710] transition
                       text-white font-semibold px-6 md:px-8 py-3 rounded 
                       text-sm md:text-base lg:text-xl flex items-center justify-center gap-2 cursor-pointer"
        >
          Get Started <span className="text-xl md:text-2xl">›</span>
        </button>
      </div>

{/* Selection */}



    </div>
  );
};

export default NewsLetter;
