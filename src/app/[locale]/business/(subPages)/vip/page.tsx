import React from "react";
import { Vip } from "@/views";
import { getQueryClient, queryFn } from "@/utils";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";

const VipPage = async () => {
  const queryClient = getQueryClient();

  const componentParams = { isParent: true, page: 1, limit: 30, slug: "VIP" };
  const faqParams = { isParent: true, page: 1, limit: 30, faq_type: "8" };
  const numbersParams = { isParent: true, page: 1, limit: 30 };

  await queryClient.prefetchQuery({
    queryKey: ["/components", componentParams],
    queryFn: (context) => queryFn(context, componentParams),
  });

  await queryClient.prefetchQuery({
    queryKey: ["/faqs", faqParams],
    queryFn: (context) => queryFn(context, faqParams),
  });

  await queryClient.prefetchQuery({
    queryKey: ["/numbers", numbersParams],
    queryFn: (context) => queryFn(context, numbersParams),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <Vip />
    </HydrationBoundary>
  );
};

export default VipPage;
