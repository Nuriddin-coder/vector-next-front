import { NextIntlClientProvider, useMessages } from "next-intl";

import { Providers } from "@/providers";
import { BaseLayout } from "@/components";
import { IChildren, IParams } from "@/types";
// import { logoIcon, logoImg } from "@/constants";
import { Manrope } from "next/font/google";
import "@/styles/globals.scss";
import "aos/dist/aos.css";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

interface IRootLayout extends IChildren {
  params: IParams;
}

export default function RootLayout({
  children,
  params: { locale },
}: Readonly<IRootLayout>) {
  const messages = useMessages();

  return (
    <html lang={locale} className={manrope.className}>
      <head>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no"
        />
        <title>Vector Taxi – Tez, ishonchli va zamonaviy</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico?v=2" />
        <meta property="og:image" content="/favicon.ico?v=2" />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:type" content="website" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <meta name="theme-color" content="#ffffff" />
      </head>
      <body>
        <NextIntlClientProvider locale={locale} messages={messages}>
          <Providers>
            <BaseLayout>{children}</BaseLayout>
          </Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
