import { getQueryClient, queryFn } from "@/utils";
import { Management } from "@/views";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import React from "react";

const ManagementPage = async () => {
  const queryClient = getQueryClient();
  const CertificateProps = { isParent: true, page: 1, limit: 30 };

  await queryClient.prefetchQuery({
    queryKey: ["/management-people", CertificateProps],
    queryFn: (context) => queryFn(context, CertificateProps),
  });
  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <Management />
    </HydrationBoundary>
  );
};

export default ManagementPage;
