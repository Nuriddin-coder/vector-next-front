import React from "react";
import { AboutUs } from "@/views";
import { getQueryClient, queryFn } from "@/utils";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";

const AboutPage = async () => {
  const queryClient = getQueryClient();
  const CertificateProps = {
    isParent: true,
    page: 1,
    limit: 30,
    slug: "about_main",
    is_active: true,
  };

  await queryClient.prefetchQuery({
    queryKey: ["/components", CertificateProps],
    queryFn: (context) => queryFn(context, CertificateProps),
  });
  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <AboutUs />
    </HydrationBoundary>
  );
};

export default AboutPage;
