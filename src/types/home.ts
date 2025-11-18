export type Locale = "en" | "ru" | "uz";

export interface NameNullType {
  btn2_link: string;
  btn2_text: { en: string; ru: string; uz: string };
  btn2_type: number;
  btn_link: string;
  btn_text: { en: string; ru: string; uz: string };
  btn_type: number;
  children: null;
  color: string;
  component_type: number;
  created_at: string;
  description: {
    en: string;
    ru: string;
    uz: string;
  };
  id: string;
  is_active: boolean;
  name: { en: string; ru: string; uz: string };
  name_id: number;
  order_num: number;
  page: {
    id: string;
    created_at: string;
    updated_at: string;
    slug: string;
    title: { en: string; ru: string; uz: string };
    meta_description: null;
    meta_title: null;
    description: null;
  };
  page_id: string;
  picture_url: string;
  title: { en: string; ru: string; uz: string };
  updated_at: string;
}

export interface MainComponentType {
  data: {
    name_not_null: string;
    name_null: NameNullType[];
  };
  has_next: boolean;
  has_previous: boolean;
  limit: number;
  page: number;
  total: number;
  total_pages: number;
}

export interface ComponentType {
  data: NameNullType[];
  locale: string;
  fileUrl?: string | undefined;
  loading?: boolean;
  scrollToTop?: () => void;
  t?: any;
}
