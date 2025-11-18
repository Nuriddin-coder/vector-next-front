// "use client"
// import { PaginationLeftIcon } from '@/assets/icons/pagination-left-icon';
// import { PaginationRightIcon } from '@/assets/icons/pagination-right-icon';
// import React from 'react'

//   const customItemRender = (
//     page: number,
//     type: string,
//     originalElement: React.ReactNode
//   ) => {
//     if (type === "page") {
//       const isActive = page === currentPage;
//       return (
//         <p
//           className={`border md:w-[40px] md:h-[40px]  flex items-center justify-center rounded-[8px] font-semibold ${
//             isActive
//               ? "text-white bg-Primary_app"
//               : "border-Clr_efef text-[#121212]"
//           }`}
//         >
//           {page}
//         </p>
//       );
//     }

//     if (type === "jump-next" || type === "jump-prev") {
//       return (
//         <p className="md:w-[40px] md:h-[40px] flex items-center justify-center">
//           ...
//         </p>
//       );
//     }

//     if (type === "page") {
//       return (
//         <p className="border text-[#121212] font-semibold rounded-[8px] border-Clr_efef md:w-[40px] md:h-[40px] flex items-center justify-center">
//           {page}
//         </p>
//       );
//     }

//     if (type === "prev") {
//       return (
//         <p className="border rounded-[8px] border-Clr_efef md:w-[40px] w-[34px] h-[34px] md:h-[40px] flex items-center justify-center">
//           <PaginationLeftIcon />
//         </p>
//       );
//     }

//     if (type === "next") {
//       return (
//         <p className="border rounded-[8px] border-Clr_efef md:w-[40px] w-[34px] h-[34px] md:h-[40px] flex items-center justify-center">
//           <PaginationRightIcon />
//         </p>
//       );
//     }

//     return originalElement;
//   };

