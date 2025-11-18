import { getQueryClient, queryFn } from "@/utils";
import { TaxiPage } from "@/views";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import React from "react";

const Taxi = async () => {
  const queryClient = getQueryClient();

  const componentParams = { isParent: true, page: 1, limit: 30, slug: "Taxi" };
  const faqParams = { isParent: true, page: 1, limit: 30, faq_type: "9" };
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
      <TaxiPage />
    </HydrationBoundary>
  );
};

export default Taxi;
