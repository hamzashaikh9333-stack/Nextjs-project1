import AuthNav from "@/components/AuthNav";
import React from "react";

const layout = ({ children }) => {
  return (
    <>
      <div>
        <AuthNav />
      </div>
      <div className="flex-1">{children}</div>
    </>
  );
};

export default layout;
