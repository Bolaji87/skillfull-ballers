import React from "react";
import Logo from "./Logo";

function SideBar() {
  return (
    <div className="bg-white shadow-md border-r border-gray-50 h-full flex flex-col py-5 gap-12 items-center">
      <Logo />
      <ul className="flex flex-col justify-between py-2 px-4 gap-3.5">
        <li className=" hover:bg-gray-50 w-full  px-14 rounded text-gray-800 py-3 text-lg font-medium">
          Goals
        </li>
        <li className=" hover:bg-gray-50 w-full  px-14 rounded text-gray-800 py-3 text-lg font-medium">
          Assists
        </li>
        <li className=" hover:bg-gray-50 w-full  px-14 rounded text-gray-800 py-3 text-lg font-medium">
          cards
        </li>
        <li className=" hover:bg-gray-50 w-full  px-14 rounded text-gray-800 py-3 text-lg font-medium">
          stats
        </li>
      </ul>
    </div>
  );
}

export default SideBar;
