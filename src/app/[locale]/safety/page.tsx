import { getQueryClient, queryFn } from "@/utils";
import { Safety } from "@/views";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import React from "react";

const SafetyPage = async () => {
  const queryClient = getQueryClient();
  
  const componentParam = {
    isParent: true,
    page: 1,
    limit: 30,
    slug: "Safety_and_confidence",
  };

  await queryClient.prefetchQuery({
    queryKey: ["/components", componentParam],
    queryFn: (context) => queryFn(context, componentParam),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <Safety />
    </HydrationBoundary>
  );
};

export default SafetyPage;
