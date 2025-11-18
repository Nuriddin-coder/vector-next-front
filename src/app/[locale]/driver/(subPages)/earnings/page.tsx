import { getQueryClient, queryFn } from "@/utils";
import { EarningPage } from "@/views";
import { HydrationBoundary, dehydrate } from "@tanstack/react-query";
import React from "react";

const componentParams = {
  isParent: true,
  page: 1,
  limit: 30,
  slug: "Earnings",
  is_active: true,
};

const faqParams = { isParent: true, page: 1, limit: 30, faq_type: 2 };

const EarningsPage = async () => {
  const queryClient = getQueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["/components", componentParams],
    queryFn: (context) => queryFn(context, componentParams),
  });

  await queryClient.prefetchQuery({
    queryKey: ["faqs", faqParams],
    queryFn: (context) => queryFn(context, faqParams),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <EarningPage />
    </HydrationBoundary>
  );
};

export default EarningsPage;
