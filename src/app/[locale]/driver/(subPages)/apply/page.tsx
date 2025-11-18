import { getQueryClient, queryFn } from "@/utils";
import { Apply } from "@/views";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import React from "react";

const ApplyPage = async () => {
  const queryClient = getQueryClient();

  const applyParams = {
    isParent: true,
    page: 1,
    limit: 30,
    slug: "Becoming_a_driver",
  };

  const applyFaqParams = { isParent: true, page: 1, limit: 30, faq_type: 3 };

  await queryClient.prefetchQuery({
    queryKey: ["/components", applyParams],
    queryFn: (context) => queryFn(context, applyParams),
  });

  await queryClient.prefetchQuery({
    queryKey: ["faqs", applyFaqParams],
    queryFn: (context) => queryFn(context, applyFaqParams),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <Apply />
    </HydrationBoundary>
  );
};

export default ApplyPage;
