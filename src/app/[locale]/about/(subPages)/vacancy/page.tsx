import { getQueryClient, queryFn } from "@/utils";
import { Vacancies } from "@/views";
import React from "react";

const VacancyPage = async () => {
  const queryClient = getQueryClient();
  const CertificateProps = { isParent: true, page: 1, limit: 6 };

  await queryClient.prefetchQuery({
    queryKey: ["/vacancies", CertificateProps],
    queryFn: (context) => queryFn(context, CertificateProps),
  });
  return (
    <div>
      <Vacancies />
    </div>
  );
};

export default VacancyPage;
