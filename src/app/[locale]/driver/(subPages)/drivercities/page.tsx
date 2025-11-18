import { getQueryClient, queryFn } from "@/utils";
import { CityPage } from "@/views";
import { HydrationBoundary, dehydrate } from "@tanstack/react-query";
// import { useSearchParams } from "next/navigation";
import React from "react";

const DriverCitys = async () => {
  const queryClient = getQueryClient();

  const regionParam = { isParent: true, page: 1, limit: 30, name: "" };
  const componentParam = { page: 1, limit: 30, slug: "Cities_driver" };

  await queryClient.prefetchQuery({
    queryKey: ["regions", regionParam],
    queryFn: (context) => queryFn(context, regionParam),
  });

  await queryClient.prefetchQuery({
    queryKey: ["/components", componentParam],
    queryFn: (context) => queryFn(context, componentParam),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <CityPage />
    </HydrationBoundary>
  );
};

export default DriverCitys;
