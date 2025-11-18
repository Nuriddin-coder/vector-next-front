"use client";
import { useLayoutEffect, useRef, useState } from "react";

interface SmoothSlideBtnsProps {
  item: any[];
  setSelectedCategory: any;
  selectedCategory: any;
  className?: string;
  t: any;
  langForText?: string;
}

export const SmoothSlideBtns: React.FC<SmoothSlideBtnsProps> = (props) => {
  const {
    item,
    setSelectedCategory,
    selectedCategory,
    className,
    t,
    langForText,
  } = props;
  const [indicator, setIndicator] = useState({
    width: 0,
    left: 0,
    height: 0,
  });
  const refs = useRef<{ [key: number]: HTMLButtonElement | null }>({});

  useLayoutEffect(() => {
    const btn = refs.current[selectedCategory];
    if (btn) {
      setIndicator({
        width: btn.offsetWidth,
        left: btn.offsetLeft,
        height: btn.offsetHeight,
      });
    }
  }, [selectedCategory]);

  const handleClick = (category: number) => {
    setSelectedCategory(category);
  };

  return (
    <div
      className={`relative flex gap-2 overflow-x-auto scrollbar-hide ${className}`}
    >
      <div
        className="absolute bg-prm rounded-[24px] transition-all duration-300 pointer-events-none"
        style={{
          width: indicator.width,
          height: indicator.height,
          transform: `translateX(${indicator.left}px)`,
        }}
      />
      {item?.map((cat) => {
        const isObject = typeof cat === "object" && cat !== null;
        const catId = isObject ? cat.id : cat;
        const catName = isObject
          ? cat.name
          : langForText
          ? t(langForText + cat)
          : cat;

        return (
          <button
            key={catId}
            ref={(el) => {
              refs.current[catId] = el;
            }}
            onClick={() => handleClick(catId)}
            className={`relative z-10 px-6 py-2 rounded-[24px] whitespace-nowrap transition-colors ${
              selectedCategory === catId
                ? "text-white"
                : "text-gray-800 hover:bg-Clr_efef transition-all duration-300"
            }`}
          >
            {catName}
          </button>
        );
      })}
    </div>
  );
};
