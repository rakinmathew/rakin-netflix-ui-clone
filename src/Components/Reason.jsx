import React from "react";
import { LuMonitor } from "react-icons/lu";
import { HiDownload } from "react-icons/hi";
import { IoTelescopeOutline } from "react-icons/io5";
import { HiSquare2Stack } from "react-icons/hi2";

const Reason = () => {
  const reasons = [
    {
      title: "Enjoy on your TV",
      details:
        " Watch on smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players and more. ",
      icons: <LuMonitor />,
    },
    {
      title: "Download your shows to watch offline",
      details:
        " Save your favourites easily and always have something to watch.",
      icons: <HiDownload />,
    },
    {
      title: "Watch everywhere",
      details:
        " Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV. ",
      icons: <IoTelescopeOutline />,
    },
    {
      title: "Create profiles for kids",
      details:
        " Send kids on adventures with their favourite characters in a space made just for them — free with your membership. ",
      icons: <HiSquare2Stack />,
    },
  ];

  return (
    <div className=" py-8 ">
      {/* Heading */}
      <div className="font-semibold ml-4 md:ml-8 lg:ml-10 text-lg sm:text-xl md:text-2xl text-white">
        More reasons to join
      </div>

      {/*  Card  */}
      <div className="mt-6   gap-5 grid grid-cols-1  md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 px-4 md:px-8 lg:px-10">
        {reasons.map((reason, index) => {
          return (
            <div key={index} className="p-6 h-[300px] bg-gradient-to-b from-blue-950 to-red-950 via-gray-900 rounded-2xl relative hover:bg-red-950 cursor-pointer">
              <div>
                <div className="text-lg text-white font-bold ">{reason.title}</div>
                <div className=" mt-3  text-gray-400 text-sm ">
                  {reason.details}
                </div>

                <div className="text-7xl right-4 bottom-4  absolute m-3 p-3 opacity-80 text-red-900">
                  {reason.icons}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Reason;
