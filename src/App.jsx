import React from "react";
import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import Movie from "./Components/Movie";
import bgimage from "./assets/bgimage.jpg";
import Reason from "./Components/Reason";
import Questions from "./Components/Questions";
import NewsLetter from "./Components/NewsLetter";
import Footer from "./Components/Footer";

const App = () => {
  return (
    <div className="relative bg-black min-h-screen overflow-hidden">
      
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-70"
        style={{ backgroundImage: `url(${bgimage})` }}
      ></div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Content */}
      <div className="relative z-10 px-4 md:px-10 lg:px-20 py-4">
        <Navbar />
        <Hero />
        <Movie />
        <Reason/>
        <Questions/>
        <NewsLetter/>
        <Footer/>
      </div>
    </div>
  );
};

export default App;








// ith last add cheyanam 

// import React from "react";
// import Hero from "./Components/Hero";
// import Movie from "./Components/Movie";

// const App = () => {
//   return (
//     <div className="bg-black min-h-screen">
//       <Hero />
//       <Movie />
//     </div>
//   );
// };

// export default App;


















































