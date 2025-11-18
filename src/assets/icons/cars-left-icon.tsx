import React from "react";

export const CarsLeftIcon: React.FC<any> = (props) => {
  const { currentIndex } = props;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={20}
      height={20}
      viewBox="0 0 20 20"
      fill="none"
    >
      <path
        className={` ${
          currentIndex
            ? "fill-gray-400 stroke-gray-400"
            : "fill-[#121212] stroke-[#121212]"
        }`}
        fillRule="evenodd"
        clipRule="evenodd"
        d="M8.77788 4.55806C9.02196 4.80214 9.02196 5.19786 8.77788 5.44194L4.84482 9.375H16.6693C17.0144 9.375 17.2943 9.65482 17.2943 10C17.2943 10.3452 17.0144 10.625 16.6693 10.625H4.84482L8.77788 14.5581C9.02196 14.8021 9.02196 15.1979 8.77788 15.4419C8.5338 15.686 8.13807 15.686 7.894 15.4419L2.894 10.4419C2.64992 10.1979 2.64992 9.80214 2.894 9.55806L7.894 4.55806C8.13807 4.31398 8.5338 4.31398 8.77788 4.55806Z"
        fill="#121212"
        stroke="#121212"
      />
    </svg>
  );
};
