import { getQueryClient, queryFn } from "@/utils";
import { Kindness } from "@/views";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import React from "react";

const ReliablePage = async () => {
  const queryClient = getQueryClient();
  const componentParam = {
    isParent: true,
    page: 1,
    limit: 30,
    slug: "Kindness_and_support",
  };

  await queryClient.prefetchQuery({
    queryKey: ["/components", componentParam],
    queryFn: (context) => queryFn(context, componentParam),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <Kindness />
    </HydrationBoundary>
  );
};

export default ReliablePage;
