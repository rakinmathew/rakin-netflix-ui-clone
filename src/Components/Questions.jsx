import React from "react";
import { useState } from "react";

const Questions = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const handleToggle = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const questions = [
    {
      question: "What is Netflix?",
      answer:
        "Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries and more on thousands of internet-connected devices. You can watch as much as you want, whenever you want, without ads.",
    },
    {
      question: "How much does Netflix cost?",
      answer:
        "Watch Netflix on your smartphone, tablet, Smart TV, laptop, or streaming device. Plans range from ₹149 to ₹649 per month.",
    },
    {
      question: "Where can I watch?",
      answer:
        "Watch anywhere, anytime. Sign in on the web or on any internet-connected device. You can also download shows to watch offline.",
    },
    {
      question: "How do I cancel?",
      answer:
        "Netflix is flexible. You can easily cancel your account online anytime. No cancellation fees.",
    },
    {
      question: "What can I watch on Netflix?",
      answer:
        "Netflix has an extensive library of films, documentaries, TV shows, anime, and award-winning originals.",
    },
    {
      question: "Is Netflix good for kids?",
      answer:
        "Netflix Kids experience is included with parental controls and kid-friendly content.",
    },
  ];

  return (
    <div className="py-10">
      {/* Heading */}
      <h2
        className="font-semibold px-4 md:px-8 lg:px-10
                     text-white text-lg sm:text-xl md:text-2xl"
      >
        Frequently Asked Questions
      </h2>

      {/* Q & A Block */}
      <div className="mt-6 space-y-4 px-4 md:px-8 lg:px-10">
        {questions.map((item, index) => {
          return (
            <div key={index}>
              {/* Questions */}
              <div
                onClick={() => handleToggle(index)}
                className="bg-gray-800 rounded
                            p-4 md:p-5
                            text-base sm:text-lg md:text-xl
                            flex justify-between items-center
                            text-white"
              >
                <span>{item.question}</span>
                <span className="text-3xl font-light cursor-pointer">
                  {" "}
                  {activeIndex === index ? "x" : "+"}{" "}
                </span>
              </div> 

              {/* Answers */}
              {activeIndex === index && (
                <div
                  className="bg-gray-800 rounded
                            mt-1
                            px-4 md:px-5 pb-5 pt-5
                            text-sm sm:text-base md:text-xl
                            text-gray-300"
                >
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Questions;

// import React from "react";

// const Questions = () => {
//   const questions = [
//     {
//       question: "What is Netflix?",
//       answer: ` Netflix is a streaming service that offers a wide variety of
//             award-winning TV shows, movies, anime, documentaries and more – on
//             thousands of internet-connected devices. You can watch as much as
//             you want, whenever you want, without a single ad – all for one low
//             monthly price. There's always something new to discover, and new TV
//             shows and movies are added every week!`,
//     },
//     {
//       question: "How much does Netflix cost?",
//       answer: ` Watch Netflix on your smartphone, tablet, Smart TV, laptop, or streaming device, all for one fixed monthly fee. Plans range from ₹149 to ₹649/month.`,
//     },
//     {
//       question: "Where can i watch?",
//       answer: ` Watch anywhere, anytime. Sign in with your Netflix account to watch instantly on the web at netflix.com from your personal computer or on any internet-connected device that offers the Netflix app, including smart TVs, smartphones, tablets, streaming media players and game consoles.

// You can also download your favourite shows with the iOS or Android app. Use downloads to watch while you're on the go and without an internet connection. Take Netflix with you anywhere.`,
//     },
//     {
//       question: "How do i cancel?",
//       answer: ` Netflix is flexible. You can easily cancel your account online in two clicks. There are no cancellation fees – start or stop your account anytime.`,
//     },
//     {
//       question: "What can i watch on Netflix?",
//       answer: ` Netflix has an extensive library of feature films, documentaries, shows, anime, award-winning Netflix originals, and more. Watch as much as you want, anytime you want.`,
//     },
//     {
//       question: "Is Netflix good for kids?",
//       answer: `
// The Netflix Kids experience is included in your membership to give parents control while kids enjoy family-friendly TV shows and films in their own space.

// Kids profiles come with PIN-protected parental controls that let you restrict the maturity rating of content kids can watch and block specific titles you don’t want kids to see..`,
//     },
//   ];
//   return (
//     <div className="py-10 ">
//       {/* Heading */}
//       <div className="font-semibold px-4 md:px-8 lg:px-10  text-white text-lg sm:text-xl md:text-2xl">
//         Frequently Asked Questions
//       </div>

//       {/* Accordion Segment */}
//      <div className="mt-6 space-y-4 px-4 md:px-8 lg:px-10">
//          {questions.map((question, index) => {
//         return (
//           <div key={index} className="py-2 px-5 ">
//             <div className="bg-gray-800 rounded p-3 md:p-3 text-base sm:text-lg md:text-xl mt-5 flex items-center justify-between sm:px-5 md:px-10 mx-5 md:mx-10">
//               <div>{question.question}</div>
//               <div className="text-4xl font-extralight  ">+</div>
//             </div>
//             <div className="text-sm sm:text-base md:text-lg text-gray-300 sm:p-12  md:p-5 pt-3 pb-3 bg-gray-800  px-5 md:px-10 mx-5 md:mx-10 mt-1">
//               <div className=""> {question.answer}</div>
//             </div>
//           </div>
//         );
//       })}
//      </div>
//     </div>
//   );
// };

// export default Questions;
