"use client";
import { useState } from "react";
import { ChervonRightIcon } from "@/assets/icons/chervon-right-icon";

const accordionData = [
  {
    id: "drivers",
    title: "Haydovchilar uchun",
    children: [
      {
        id: "driver-registration",
        title: "Ro'yxatdan o'tish",
        path: "/drivers/register",
      },
      {
        id: "driver-documents",
        title: "Hujjatlar",
        path: "/drivers/documents",
      },
      {
        id: "driver-training",
        title: "O'qitish",
        path: "/drivers/training",
      },
    ],
  },
  {
    id: "passengers",
    title: "Yo'lovchilar uchun",
    children: [
      {
        id: "booking",
        title: "Buyurtma berish",
        content: "How to book a ride",
      },
      {
        id: "payment",
        title: "To'lov",
        content: "Payment methods and options",
      },
      {
        id: "safety",
        title: "Xavfsizlik",
        content: "Safety guidelines for passengers",
      },
    ],
  },
  {
    id: "business",
    title: "Biznes egalari uchun",
    children: [
      {
        id: "partnership",
        title: "Hamkorlik",
        content: "Business partnership opportunities",
      },
      {
        id: "fleet",
        title: "Avtomobil parki",
        content: "Fleet management services",
      },
      {
        id: "analytics",
        title: "Analitika",
        content: "Business analytics and reporting",
      },
      {
        id: "support",
        title: "Qo'llab-quvvatlash",
        content: "Business support services",
      },
    ],
  },
];

export const HeaderAccordion = ({ close }: any) => {
  const [expandedItems, setExpandedItems] = useState(new Set([""]));

  const toggleItem = (id: string) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedItems(newExpanded);
  };

  const toggleChild = (childPath: string) => {
    console.log(`Navigating to ${childPath}`);
    close();
  };

  const getArrowIcon = (item: any) => {
    const isExpanded = expandedItems.has(item.id);
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={20}
        height={20}
        viewBox="0 0 20 20"
        fill="none"
        style={{
          transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)",
          transition: "transform 0.3s ease",
        }}
      >
        <path
          d="M15.832 7.5L9.9987 12.5L4.16536 7.5"
          stroke="#4D4D4D"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  };

  const getChildArrowIcon = () => {
    return <ChervonRightIcon />;
  };

  return (
    <div className="w-full max-w-md mx-auto mb-4">
      {accordionData?.map((item: any, index: number) => (
        <div
          key={item.id}
          className="bg-Light_background rounded-[12px] overflow-hidden transition-all duration-300"
          style={{
            marginTop: index === 0 ? "0" : "10px",
          }}
        >
          <button
            onClick={() => !item.hasSubmenu && toggleItem(item.id)}
            className="w-full px-4 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-200"
            style={{ cursor: item.hasSubmenu ? "pointer" : "pointer" }}
          >
            <span className="text-Dark_background">{item.title}</span>
            <span className="">{getArrowIcon(item)}</span>
          </button>

          {!item?.hasSubmenu && item?.children && (
            <div
              className="overflow-hidden transition-all duration-300 ease-in-out"
              style={{
                maxHeight: expandedItems.has(item.id) ? "1000px" : "0",
                opacity: expandedItems.has(item.id) ? 1 : 0,
              }}
            >
              <div className=" border-t border-[#EFEFEF]">
                {item?.children?.map((child: any) => (
                  <div key={child.id}>
                    <button
                      onClick={() => toggleChild(child?.path)}
                      className="w-full px-4 py-3 text-left flex items-center justify-between hover:bg-gray-100 transition-colors duration-200"
                    >
                      <span className="text-gray-600 text-sm">
                        {child?.title}
                      </span>
                      <span className="text-gray-400 flex-shrink-0 ml-2">
                        {getChildArrowIcon()}
                      </span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};
