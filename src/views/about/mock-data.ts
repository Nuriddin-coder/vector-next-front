import Certificates1 from "@/assets/images/about/certificate-1.png";
import Certificates2 from "@/assets/images/about/certificate-2.png";
import Certificates3 from "@/assets/images/about/certificate-3.png";
import Certificates4 from "@/assets/images/about/certificate-4.png";
import Certificates5 from "@/assets/images/about/certificate-5.png";
import Certificates6 from "@/assets/images/about/certificate-6.png";
import Csharp from "@/assets/images/about/c-sharp.png";
import JS from "@/assets/images/about/java-script.png";
import DevOps from "@/assets/images/about/devOps.png";
import UiUx from "@/assets/images/about/ui-ux.png";
import Phyton from "@/assets/images/about/phyton.png";
import DataSince from "@/assets/images/about/data-since.png";
import PM from "@/assets/images/about/PM.png";
import SWT from "@/assets/images/about/SWT.png";


export const CertificatesMockData = [
  {
    id: 1,
    img: Certificates1,
    title: "Certificate",
    seriaNum: "00990",
    description:
      "Resident certificate of the Software Products and Information Technology Park dated September 23, 2020",
  },
  {
    id: 2,
    img: Certificates2,
    title: "Certificate",
    seriaNum: "00990",
    description:
      "Resident certificate of the Software Products and Information Technology Park dated September 23, 2020",
  },
  {
    id: 3,
    img: Certificates3,
    title: "Certificates",
    seriaNum: "00990",
    description:
      "Resident certificate of the Software Products and Information Technology Park dated September 23, 2020",
  },
  {
    id: 4,
    img: Certificates4,
    title: "Certificate",
    seriaNum: "00990",
    description:
      "Resident certificate of the Software Products and Information Technology Park dated September 23, 2020",
  },
  {
    id: 5,
    img: Certificates5,
    title: "Certificate",
    seriaNum: "00990",
    description:
      "Resident certificate of the Software Products and Information Technology Park dated September 23, 2020",
  },
  {
    id: 6,
    img: Certificates6,
    title: "Certificate",
    seriaNum: "00990",
    description:
      "Resident certificate of the Software Products and Information Technology Park dated September 23, 2020",
  },
  {
    id: 6,
    img: Certificates3,
    title: "Certificate",
    seriaNum: "00990",
    description:
      "Resident certificate of the Software Products and Information Technology Park dated September 23, 2020",
  },
];
export const allJobs = [
  {
    id: "71ffa571-8472-49eb-82ed-1a8fecab8664",
    category: "backendDeveloper",
    title: {
      en: "wewe",
      ru: "wew", 
      uz: "err"
    },
    level: "Strong Junior",
    experience: "1-3",
    type: "partTime",
    salary: "",
    date: "2025.08.12",
    views: 108,
    iconUrl: Phyton,
    created_at: "2025-08-12T11:41:30.907537Z",
    updated_at: "2025-08-12T11:41:30.907537Z",
    is_active: true,
    order_num: 1,
    picture_url: "image_20250812114122.png"
  },
  {
    id: "717bba7b-01f0-409b-a86b-60d5f77684c9",
    category: "backendDeveloper",
    title: {
      en: "Backend Developer",
      ru: "Backend Разработчик",
      uz: "Backend Dasturchi"
    },
    level: "Middle",
    experience: "3-5",
    type: "fullTime",
    salary: "2500$",
    date: "2025.08.12",
    views: 95,
    iconUrl: Csharp,
    created_at: "2025-08-12T10:30:00.000000Z",
    updated_at: "2025-08-12T10:30:00.000000Z",
    is_active: true,
    order_num: 2,
    picture_url: "backend_dev.png"
  },
  {
    id: "006c4c96-fad4-49a2-9a09-22bd2df7a694",
    category: "frontendDeveloper",
    title: {
      en: "Frontend Developer",
      ru: "Frontend Разработчик",
      uz: "Frontend Dasturchi"
    },
    level: "Senior",
    experience: "5-8",
    type: "fullTime",
    salary: "3500$",
    date: "2025.08.12",
    views: 120,
    iconUrl: JS,
    created_at: "2025-08-12T09:15:00.000000Z",
    updated_at: "2025-08-12T09:15:00.000000Z",
    is_active: true,
    order_num: 3,
    picture_url: "frontend_dev.png"
  },
  {
    id: "aac8e5d4-9c7c-4082-9750-1423fc4b9aa0",
    category: "design",
    title: {
      en: "UX/UI Designer",
      ru: "UX/UI Дизайнер",
      uz: "UX/UI Dizayner"
    },
    level: "Middle+",
    experience: "3-6",
    type: "fullTime",
    salary: "2800$",
    date: "2025.08.12",
    views: 85,
    iconUrl: UiUx,
    created_at: "2025-08-12T08:45:00.000000Z",
    updated_at: "2025-08-12T08:45:00.000000Z",
    is_active: true,
    order_num: 4,
    picture_url: "designer.png"
  },
  {
    id: "e7ae3bfa-d8c0-47d5-b598-028714e34015",
    category: "devops",
    title: {
      en: "DevOps Engineer",
      ru: "DevOps Инженер",
      uz: "DevOps Muhandis"
    },
    level: "Senior",
    experience: "5-8",
    type: "fullTime",
    salary: "4000$",
    date: "2025.08.12",
    views: 75,
    iconUrl: DevOps,
    created_at: "2025-08-12T08:00:00.000000Z",
    updated_at: "2025-08-12T08:00:00.000000Z",
    is_active: true,
    order_num: 5,
    picture_url: "devops.png"
  }
];

export const categories = [
  "all",
  "backendDeveloper",
  "frontendDeveloper",
  "design",
  "devops",
];

export const bigBoss = [
  {
    name: "Sultanov Shavkat Adilovich",
    position: "CEO of Vector-PVT",
    email: "shavkat@vector-pvt.uz",
    receptionDays: "Every Monday, 15:00",
  },
];

export const loalTeam = [
  {
    name: "Foziljon Solijonov",
    position: "UI/UX Designer",
    img: UiUx,
  },
  {
    name: "Eljahon Normo'minov",
    position: "UI/UX Designer",
    img: JS,
  },
  {
    name: "Shoakbar Muxtarov",
    position: "UI/UX Designer",
    img: PM,
  },
  {
    name: "Shoakbar Muxtarov",
    position: "UI/UX Designer",
    img: PM,
  },
  {
    name: "Foziljon Solijonov",
    position: "UI/UX Designer",
    img: UiUx,
  },
  {
    name: "Eljahon Normo'minov",
    position: "UI/UX Designer",
    img: JS,
  },
  {
    name: "Shoakbar Muxtarov",
    position: "UI/UX Designer",
    img: PM,
  },
  {
    name: "Shoakbar Muxtarov",
    position: "UI/UX Designer",
    img: PM,
  },
  {
    name: "Foziljon Solijonov",
    position: "UI/UX Designer",
    img: UiUx,
  },
  {
    name: "Eljahon Normo'minov",
    position: "UI/UX Designer",
    img: JS,
  },
  {
    name: "Shoakbar Muxtarov",
    position: "UI/UX Designer",
    img: PM,
  },
];