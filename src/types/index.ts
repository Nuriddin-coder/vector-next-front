import {TProvider} from "@/types/payment";
import {ReactNode} from "react";
import {StaticImageData} from "next/image";

export type TLocale = "uz" | "en" | "ru" | "kr";

export interface IChildren {
  children: ReactNode;
}

export interface IParams {
  locale: TLocale;
}

export interface ILocaleData {
  uz: string;
  ru: string;
  en: string;
  kr: string;
}

export interface IFetchingProps {
  url: string;
  params?: TObject;
  enabled?: boolean;
}

export type TPrimitive = string | number | boolean;

export type TObject<T = TPrimitive> = Record<string, T>;

export interface IInitialData {
  createdAt: string;
  updatedAt: string;
  _id: string;
  __v: number;
}

export interface IData<T> {
  data: T;
  limit: number;
  totalCount: number;
  pagesCount: number;
  currentPage: number;
  resultCount: number;
}

export interface IPriceRange {
  'price.gte': number;
  'price.lte': number;
}

export type TOnChangePriceRange = (value: number | number[], name?: keyof IPriceRange) => void;

export type IStatus = "ACTIVE" | "INACTIVE";

export type TProductType = "ALL" | "NEW" | "OLD";

export interface ILink {
  icon: StaticImageData,
  text?: string;
  link: string;
}

export interface INavLink extends Omit<ILink, 'icon'> {
  icon: {
    outline: StaticImageData;
    filled: StaticImageData
  }
}

export interface ISelectData<T = string> {
  value: T;
  label: string;
  see?: string;
}

export interface IImage {
  image: string;
  _id: string;
}

export interface IAdditionalInfo {
  title: string;
  content: string;
  subtitle: string;
  icon: StaticImageData;
}
export type TNavLink = {
  label: string;
  href: string;
}

export interface IVacancy {
  id: string;
  category: string;
  title: {
    en: string;
    ru: string;
    uz: string;
  };
  level: string;
  experience: string;
  type: string;
  salary: string;
  date: string;
  views?: number;
  iconUrl?: any;
  created_at: string;
  updated_at: string;
  is_active: boolean;
  order_num: number;
  picture_url: string;
}

export interface IVacancyResponse {
  data: IVacancy[];
  pagination: {
    current_page: number;
    limit: number;
    total: number;
    total_pages: number;
  };
}
