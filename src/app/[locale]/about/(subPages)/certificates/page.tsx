import { getQueryClient, queryFn } from "@/utils";
import { Certificates } from "@/views";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import React from "react";

const CertificatesPage = async () => {
  const queryClient = getQueryClient();
  const CertificateProps = { isParent: true, page: 1, limit: 30 };

  await queryClient.prefetchQuery({
    queryKey: ["/certificates", CertificateProps],
    queryFn: (context) => queryFn(context, CertificateProps),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <Certificates />
    </HydrationBoundary>
  );
};

export default CertificatesPage;
