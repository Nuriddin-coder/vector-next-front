import { createSharedPathnamesNavigation } from "next-intl/navigation";

import { locales } from "@/constants";

export const { Link, useRouter, usePathname } = createSharedPathnamesNavigation(
  { locales }
);

export { Footer } from "./footer";
export { LocaleSwitcher } from "./locale-switcher";
export { BaseLayout } from "./layout";
export { Header } from "./header";
export { MainLoader } from "./main-loader";
export { ParametrModal } from "./parametr-modal";
export { ComponentSectionFirst } from "./ComponentSectionFirst";
export { ComponentSectionSecond } from "./ComponentSectionSecond";
export { ComponentSectionThird } from "./ComponentSectionThird";
export { ComponentWithIcons } from "./ComponentWithIcons";
export { DownloadSeciton } from "./DownloadSeciton";
export { FaqAccodrion } from "./faq-accodrion";
export { MainAccordion } from "./main-accordion";
export { Upload } from "./uploade";
export { SwiperSecondary } from "./swiperSecondary";
export { CommentSwiper } from "./comment-swiper";
export { SmoothSlideBtns } from "./smooth-slide-btns";
export { CustomVehicle } from "./custom-vehicle";
export { PrimaryBtn } from "./primary-btn";
export { Spinner } from "./spinner";
export { NavigateHeading } from "./navigate-heading";
export { CustomDialog } from "./custom-dialog";
export { scrollToTop } from "./scroll-top";
export { ImagePreview } from "./image-preview";
export { TooltipButton } from "./tooltip-btn";
export { HeaderSecond } from "./headerSecond/header-second";
export { VideoPlayer } from "./video-player";
export { FormatPhoneNumber } from "./format-phone-number";
