"use client";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useMemo, useState } from "react";
import AOS from "aos";
import { usePathname } from "@/components";
import { useFetchData } from "@/hooks";
import { useSearchParams } from "next/navigation";

export const useHeaderProps = () => {
  const t = useTranslations();
  const pathname = usePathname();
  const locale = useLocale();
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [showButton, setShowButton] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [open, setOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);
  const searchParams = useSearchParams();
  const service_id = searchParams.get("service_id");

  const toggleMenu = () => setShowMenu(!showMenu);

  const currentPath = useMemo(() => {
    const path = pathname?.split("/");
    return path[1];
  }, [pathname]);

  const isActiveRouter = useMemo(() => {
    return pathname;
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    AOS.init();
    const handleScroll = () => {
      setShowButton(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  function useActiveLink() {
    return (href: string) => pathname?.startsWith(href) || pathname === href;
  }

  const activeLink = useActiveLink();

  const { data } = useFetchData<{ data: any[] }>({
    url: "/topics/tree",
    params: { isParent: true, page: 1, limit: 30 },
  });

  const childTabId = data?.data[0]?.children[0]?.id;
  const parentTabId = data?.data[0]?.id;

  const showDrawer = () => {
    setOpen(true);
  };

  const onClose = () => {
    setOpen(false);
  };

  // const langItem = [
  //   {
  //     key: "uz",
  //     label: "O'zb",
  //     onClick: () => changeLanguage("uz"),
  //     icon: UzbLangIcon,
  //     active: i18n.language === "uz",
  //   },
  //   {
  //     key: "ru",
  //     label: "Рус",
  //     onClick: () => changeLanguage("ru"),
  //     icon: RusLangIcon,
  //     active: i18n.language === "ru",
  //   },
  //   {
  //     key: "en",
  //     label: "Eng",
  //     onClick: () => changeLanguage("en"),
  //     icon: EngLangIcon,
  //     active: i18n.language === "en",
  //   },
  // ];

  const mainNavigateHeader = [
    {
      id: "1",
      title: t("forDriver"),
      path: "/driver",
    },
    {
      id: "2",
      title: t("forRider"),
      path: "/rider",
    },
    {
      id: "3",
      title: t("forBusiness"),
      path: "/business",
    },
  ];

  const businessChildNavigateItem = [
    {
      id: 1,
      title: "header.business.main",
      path: `${pathname}?service_id=${service_id}`,
    },
    {
      id: 2,
      title: "header.business.products",
      path: "/business/products",
    },
    {
      id: 3,
      title: "header.business.contactus",
      path: "/business/contact",
    },
  ];

  const handleLangClick = (onClick: () => void) => {
    onClick();
    onClose();
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const handleRemoveUser = () => {
    setIsModalOpen(false);
  };

  return {
    t,
    currentPath,
    isActiveRouter,
    showButton,
    toggleMenu,
    showMenu,
    pathname,
    activeLink,
    childTabId,
    parentTabId,
    locale,
    open,
    showDrawer,
    onClose,
    mainNavigateHeader,
    businessChildNavigateItem,
    isModalOpen,
    setIsModalOpen,
    handleLangClick,
    handleCancel,
    handleRemoveUser,
    isSticky,
  };
};
