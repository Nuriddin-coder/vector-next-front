export interface DoenloadSectionType {
  locale: string;
  fileUrl: string | undefined;
  data: any;
  dataSecond: any;
  t: any;
}

export interface RegionByIdType {
  children: null;
  coordinate: null;
  created_at: string;
  description: { en: string; ru: string; uz: string };
  id: string;
  name: { en: string; ru: string; uz: string };
  order_num: number;
  parent: {
    coordinate: null;
    description: null;
    id: null;
    name: null;
    order_num: null;
    picture_url: null;
  };
  parent_id: null;
  picture_url: string;
  updated_at: string;
}
