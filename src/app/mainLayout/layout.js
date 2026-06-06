import MainNav from "@/components/MainNav";
import React from "react";

const layout = ({ children }) => {
  return (
    <>
      <div>
        <MainNav />
      </div>
      <div className="flex-1">{children}</div>
    </>
  );
};

export default layout;
