import { getQueryClient, queryFn } from "@/utils";
import { RiderPage } from "@/views";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import React from "react";

const RiderMainPage = async () => {
  const queryClient = getQueryClient();
  const param = {
    isParent: true,
    page: 1,
    limit: 30,
    slug: "Rider",
    is_active: true,
  };
  const componentParam = {
    isParent: true,
    page: 1,
    limit: 30,
    slug: "Get_a_ride",
    is_active: true,
  };

  const treeParams = { isParent: true, limit: 30 };
  const topicParams = { isParent: true, page: 1, limit: 30 };

  await queryClient.prefetchQuery({
    queryKey: ["/components", param],
    queryFn: (context) => queryFn(context, param),
  });
  await queryClient.prefetchQuery({
    queryKey: ["/components", componentParam],
    queryFn: (context) => queryFn(context, componentParam),
  });

  await queryClient.prefetchQuery({
    queryKey: ["tariffs/tree", treeParams],
    queryFn: (context) => queryFn(context, treeParams),
  });

  await queryClient.prefetchQuery({
    queryKey: ["/topics/tree", topicParams],
    queryFn: (context) => queryFn(context, topicParams),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <RiderPage />
    </HydrationBoundary>
  );
};

export default RiderMainPage;
