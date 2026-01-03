import React from "react";

const Footer = () => {
  const links = [
    "FAQ",
    "Help Center",
    "Account",
    "Media Center",
    "Investor Relations",
    "Jobs",
    "Ways to Watch",
    "Terms of Use",
    "Privacy",
    "Cookie Preferences",
    "Corporate Information",
    "Contact Us",
    "Speed Test",
    "Legal Notices",
    "Only on Netflix",
  ];
  return (
    <div className="py-10 px-4 md:px-8 lg:px-16">
      <div className="mb-6 text-sm sm:text-base">
        Questions? Call{" "}
        <span className="text-gray-300 underline cursor-pointer">
          {" "}
          000-800-919-1743{" "}
        </span>
      </div>

      <div className="py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-base text-gray-300 ">
          {links.map((link, index) => (
            <div
              key={index}
              className="underline hover:text-white cursor-pointer"
            >
              {" "}
              {link}{" "}
            </div>
          ))}
        </div>
      </div>

      {/* Select  */}

 <div className="flex  mt-3 items-center gap-2 md:gap-4">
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



      </div>

<p className="py-10 text-sm text-gray-300">Netflix India</p>
<p className="my-2 text-sm text-gray-300">This page is protected by Google reCAPTCHA to ensure you're not a bot.<span className="text-blue-600 underline text-base cursor-pointer"> Learn more.</span></p>


    </div>
  );
};

export default Footer;
