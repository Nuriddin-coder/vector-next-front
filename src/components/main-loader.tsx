import React from "react";
import { Riple } from "react-loading-indicators";

export const MainLoader = () => {
  return (
    <div className="flex items-center justify-center w-full h-screen">
      <Riple color="#3d1bba" size="large" text="" textColor="#3d1bba" />
    </div>
  );
};
