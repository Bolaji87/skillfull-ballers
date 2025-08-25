import Image from "next/image";
import React from "react";

function Logo() {
  return (
    <div className="max-w-40 ">
      <Image
        width={100}
        height={100}
        src="/logo-dark.png"
        alt="logo"
        className="w-full h-32 object-cover"
      />
    </div>
  );
}

export default Logo;
