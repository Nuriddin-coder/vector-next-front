import React from "react";

const numberData = [
  {
    id: 1,
    name: "Hamkor shifoxonalar",
    count: 100,
  },
  {
    id: 2,
    name: "Zamonaviy maxsus transportlar",
    count: 870,
  },
  {
    id: 3,
    name: "Malakali haydovchilar",
    count: 560,
  },
  {
    id: 4,
    name: "Xizmat turlari",
    count: 30,
  },
];

export const AboutNumbers = ({ t }: { t: any }) => {
  return (
    <div className="about_numbers py-[60px] lg:py-[126px] mb-[60px] lg:mb-[120px]">
      <div className="container">
        <h2 className="text-Clr1212 sm:text-[28px] md:text-[32px] text-center lg:text-[36px] font-medium pb-5 lg:pb-10">
          {t("infosNumberTitle")}
        </h2>
        <div className="bg-white p-5 lg:p-8 rounded-[20px] grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-x-4">
          {numberData?.map((item: any) => (
            <div
              key={item.id}
              className="bg-black-color border-1 border-Clr_efef h-[100px] lg:h-full flex flex-col gap-y-2 rounded-[20px] w-full text-center py-4 lg:p-6"
            >
              <strong className="text-Clr1212 text-[18px] font-semibold lg:text-[44px] lg:font-bold">
                {item?.count}+
              </strong>
              <p className="text-[12px] lg:text-[16px] lg:pt-4 font-light text-Clr9E9E w-[140px] lg:w-full mx-auto">
                {item?.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
