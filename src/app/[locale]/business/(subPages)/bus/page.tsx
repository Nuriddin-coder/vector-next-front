import { getQueryClient, queryFn } from "@/utils";
import { Bus } from "@/views";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import React from "react";

const BusPage = async () => {
  const queryClient = getQueryClient();

  const componentParams = {
    isParent: true,
    page: 1,
    limit: 30,
    slug: "Bus_and_miniven",
  };
  const faqParams = { isParent: true, page: 1, limit: 30, faq_type: "7" };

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
      <Bus />
    </HydrationBoundary>
  );
};

export default BusPage;
