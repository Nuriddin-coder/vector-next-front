import { getQueryClient, queryFn } from "@/utils";
import { MainPage } from "@/views";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import React from "react";

const BusinessPage = async () => {
  const queryClient = getQueryClient();

  const componentParams = {
    isParent: true,
    page: 1,
    limit: 30,
    slug: "Business",
  };

  const serviceParams = {
    isParent: true,
    page: 1,
    limit: 30,
  };

  const faqParams = { isParent: true, page: 1, limit: 30, faq_type: "1" };

  await queryClient.prefetchQuery({
    queryKey: ["/components", componentParams],
    queryFn: (context) => queryFn(context, componentParams),
  });

  await queryClient.prefetchQuery({
    queryKey: ["/business-services", serviceParams],
    queryFn: (context) => queryFn(context, serviceParams),
  });

  await queryClient.prefetchQuery({
    queryKey: ["/faqs", faqParams],
    queryFn: (context) => queryFn(context, faqParams),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <MainPage />
    </HydrationBoundary>
  );
};

export default BusinessPage;
