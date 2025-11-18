import { getQueryClient, queryFn } from "@/utils";
import { GetRide } from "@/views";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import React from "react";

const GetRidePage = async () => {
  const queryClient = getQueryClient();

  const componentParams = {
    isParent: true,
    page: 1,
    limit: 30,
    slug: "Get_a_ride",
    is_active: true,
  };

  await queryClient.prefetchQuery({
    queryKey: ["/components", componentParams],
    queryFn: (context) => queryFn(context, componentParams),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <GetRide />
    </HydrationBoundary>
  );
};

export default GetRidePage;
