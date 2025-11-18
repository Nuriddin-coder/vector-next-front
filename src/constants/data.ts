import { ISelectData, TLocale, TNavLink } from "@/types";

export const fileUrl = process.env.NEXT_PUBLIC_IMAGE_URL;

//// Icon's :
import { CallFooterIcon } from "@/assets/icons/call-footer-icon";
import { EmailIcon } from "@/assets/icons/email-icon";
import { LocationIcon } from "@/assets/icons/location-icon";
import { TelegramWhite } from "@/assets/icons/telegram-white";
import { YoutubeWhite } from "@/assets/icons/youtube-white";
import { LinkedinIcon } from "@/assets/icons/linkedin-icon";
import { WhatsUpIcon } from "@/assets/icons/whats-up-icon";
import { FacebookWhite } from "@/assets/icons/facebook-white";
import { InstagramWhite } from "@/assets/icons/instagram-white";

export const locales: TLocale[] = ["uz", "en", "ru"];

export const localesData: ISelectData<TLocale>[] = [
  { value: "uz", label: "UZ", see: "Uzbek" },
  { value: "ru", label: "RU", see: "Russian" },
  { value: "en", label: "EN", see: "English" },
];

export const loadingMockData: number[] = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12,
];

export const navLinks: TNavLink[] = [
  { label: "home", href: "/" },
  { label: "about", href: "/about" },
  { label: "news", href: "/news" },
  { label: "contact", href: "/contact" },
];

//// Footer Data :

export const aboutUs = [
  {
    id: 1,
    title: "aboutUs",
    path: "/about",
  },
  {
    id: 2,
    title: "management",
    path: "/about/management",
  },
  {
    id: 3,
    title: "certificates",
    path: "/about/certificates",
  },
  {
    id: 4,
    title: "vacancies",
    path: "/about/vacancy",
  },
];

export const socialFooterLink = [
  {
    id: 1,
    icon: TelegramWhite,
  },
  {
    id: 2,
    icon: InstagramWhite,
  },
  {
    id: 3,
    icon: YoutubeWhite,
  },
  {
    id: 4,
    icon: FacebookWhite,
  },
  {
    id: 6,
    icon: WhatsUpIcon,
  },
  {
    id: 5,
    icon: LinkedinIcon,
  },
];

export const businessLinks = [
  {
    id: 1,
    title: "header.main.business2",
    path: "/business",
  },
];

export const contact = [
  {
    id: 1,
    title: "+998 55 500 19 19",
    icon: CallFooterIcon,
  },
  {
    id: 2,
    title: "admin@vector-taxi.uz",
    icon: EmailIcon,
  },
  {
    id: 3,
    title: "Mirzo Ulug'bek shoh ko'chasi 35, Toshkent, O'zbekiston",
    icon: LocationIcon,
  },
];
