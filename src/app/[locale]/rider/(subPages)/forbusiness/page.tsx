import { getQueryClient, queryFn } from "@/utils";
import { ForBusiness } from "@/views";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import React from "react";

const ForBusinessPage = async () => {
  const queryClient = getQueryClient();

  const componentParams = {
    isParent: true,
    page: 1,
    limit: 30,
    slug: "For_your_business",
    is_active: true,
  };

  await queryClient.prefetchQuery({
    queryKey: ["/components", componentParams],
    queryFn: (context) => queryFn(context, componentParams),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <ForBusiness />
    </HydrationBoundary>
  );
};

export default ForBusinessPage;
