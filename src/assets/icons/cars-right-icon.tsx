import React from "react";
export const CarsRightIcon: React.FC<any> = (props) => {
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
            : " fill-[#121212] stroke-[#121212]"
        }`}
        fillRule="evenodd"
        clipRule="evenodd"
        d="M11.2221 4.55806C10.978 4.80214 10.978 5.19786 11.2221 5.44194L15.1552 9.375H3.33073C2.98555 9.375 2.70573 9.65482 2.70573 10C2.70573 10.3452 2.98555 10.625 3.33073 10.625H15.1552L11.2221 14.5581C10.978 14.8021 10.978 15.1979 11.2221 15.4419C11.4662 15.686 11.8619 15.686 12.106 15.4419L17.106 10.4419C17.3501 10.1979 17.3501 9.80214 17.106 9.55806L12.106 4.55806C11.8619 4.31398 11.4662 4.31398 11.2221 4.55806Z"
        fill="#121212"
        stroke="#121212"
      />
    </svg>
  );
};
