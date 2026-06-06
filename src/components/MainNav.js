import React from "react";
import Link from "next/link";
import { ModeToggle } from "./ToggleTheme";

const MainNav = () => {
  return (
    <div className="flex gap-4 bg-gray-800 p-3 justify-between items-center">
      <Link
        href="/mainLayout/home"
        className="text-2xl font-bold text-white p-2"
      >
        Home
      </Link>
      <Link
        href="/mainLayout/products"
        className="text-2xl font-bold text-white p-2"
      >
        Products
      </Link>
      <div className="flex text-2xl gap-4 p-3">
        <ModeToggle />
      </div>
    </div>
  );
};

export default MainNav;
