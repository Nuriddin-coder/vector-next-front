import {MetadataRoute} from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Vecktor Taxi - Tez, Oson, Qulay va Arzon Taxilar",
    short_name: "Vecktor Taxi ",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#ffffff",
    lang: "uz",
    description: "Vecktor Taxi  -  Tez va oson Taxilar qilishingiz uchun maxsus takliflar.",
    related_applications: [
      {
        platform: "web",
        url: "https://vector-taxi.uz/",
      },
    ],
    prefer_related_applications: false,
    categories: ["Taxi", "Delivery", "Kidi", "Hospital", "Transport", "Travel", "Transportation", "Taxi", "Delivery", "Hospital Taxi", "Transport Taxi", "Travel Taxi", "Transportation Taxi"],
    orientation: "portrait-primary",
    dir: "ltr"
  };
}
