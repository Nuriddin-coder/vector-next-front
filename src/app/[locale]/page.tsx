import { getQueryClient, queryFn } from "@/utils";
import { HydrationBoundary, dehydrate } from "@tanstack/react-query";
import { HomePage } from "@/views";

export default async function Home() {
  const queryClient = getQueryClient();
  const threeParams = {
    isParent: true,
    limit: 30,
  };
  const componentParams = {
    isParent: true,
    page: 1,
    limit: 30,
    slug: "Main_Page",
    is_active: true,
  };
  const topicParams = { isParent: true, page: 1, limit: 30 };

  await queryClient.prefetchQuery({
    queryKey: ["tariffs/tree", threeParams],
    queryFn: (context) => queryFn(context, threeParams),
  });

  await queryClient.prefetchQuery({
    queryKey: ["/components", componentParams],
    queryFn: (context) => queryFn(context, componentParams),
  });

  await queryClient.prefetchQuery({
    queryKey: ["/topics/tree", topicParams],
    queryFn: (context) => queryFn(context, topicParams),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <HomePage />
    </HydrationBoundary>
  );
}
