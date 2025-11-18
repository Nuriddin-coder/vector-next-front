"use client";

import { FC } from "react";
import { IChildren } from "@/types";
import { Footer, HeaderSecond } from "@/components";
import { Header } from "@/components/header";
import { usePathname } from "next/navigation";

export const BaseLayout: FC<IChildren> = async ({ children }) => {

  // const queryClient = getQueryClient();
  // const params = { isParent: true, limit: "all" };

  // await queryClient.prefetchQuery<TCategoryData>({
  //   queryKey: ["/categories/public", params],
  //   queryFn: (context) => queryFn<TCategoryData>(context, params),
  // });

  return (
    <div>
      <div>
        <Header />
      </div>
      <main>{children}</main>
      <Footer />
    </div>
  );
};
