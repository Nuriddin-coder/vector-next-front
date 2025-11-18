import { getQueryClient, queryFn } from "@/utils";
import { HelpPage } from "@/views";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import React from "react";

const Help = async () => {
  const queryClient = getQueryClient();

  const componentParams = { isParent: true, page: 1, limit: 30 };

  await queryClient.prefetchQuery({
    queryKey: ["/topics/tree", componentParams],
    queryFn: (context) => queryFn(context, componentParams),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <HelpPage />
    </HydrationBoundary>
  );
};

export default Help;
