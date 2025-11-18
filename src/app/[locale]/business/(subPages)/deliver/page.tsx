import React from "react";
import { getQueryClient, queryFn } from "@/utils";
import { Deliver } from "@/views";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";

const DeliverPage = async () => {
    const queryClient = getQueryClient();
  
    const componentParams = { isParent: true, page: 1, limit: 30, slug: "Delivery" }
    const faqParams = { isParent: true, page: 1, limit: 30, faq_type: "4" };
  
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
      <Deliver />
    </HydrationBoundary>
  );
};

export default DeliverPage;
