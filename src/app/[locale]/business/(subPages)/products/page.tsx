import { getQueryClient, queryFn } from "@/utils";
import { Product } from "@/views";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import React from "react";

const ProductPage = async () => {
  const queryClient = getQueryClient();

  const ComponentParams = {
    isParent: true,
    page: 1,
    limit: 30,
    slug: "Products",
  };

  await queryClient.prefetchQuery({
    queryKey: ["/components", ComponentParams],
    queryFn: (context) => queryFn(context, ComponentParams),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <Product />
    </HydrationBoundary>
  );
};

export default ProductPage;
