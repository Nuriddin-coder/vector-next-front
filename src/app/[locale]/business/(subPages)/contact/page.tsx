import { getQueryClient, queryFn } from "@/utils";
import { Contact } from "@/views";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import React from "react";

const ContactPage = async () => {
  const queryClient = getQueryClient();

  const ComponentParams = {
    isParent: true,
    page: 1,
    limit: 30,
    slug: "Contact_us",
  };

  await queryClient.prefetchQuery({
    queryKey: ["/components", ComponentParams],
    queryFn: (context) => queryFn(context, ComponentParams),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <Contact />
    </HydrationBoundary>
  );
};

export default ContactPage;
