import React from "react";
import { getQueryClient, queryFn } from "@/utils";
import { HydrationBoundary, dehydrate } from "@tanstack/react-query";
import { DriverPage } from "@/views";

const Driver = async () => {
  const queryClient = getQueryClient();

  const componentParams = {
    isParent: true,
    page: 1,
    limit: 30,
    slug: "Driver",
    is_active: true,
  };

  await queryClient.prefetchQuery({
    queryKey: ["/components", componentParams],
    queryFn: (context) => queryFn(context, componentParams),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <DriverPage />
    </HydrationBoundary>
  );
};

export default Driver;
