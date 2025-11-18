"use client";
import { useEffect, useRef, useState } from "react";
import { useFetchData } from "./use-fetch";
import { useLocale, useTranslations } from "next-intl";
import { fileUrl } from "@/constants/data";
import { get } from "lodash";

export const useMainSwiperProps = () => {
  const t = useTranslations();
  const locale = useLocale();
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [currentSlideIndexModal, setCurrentSlideIndexModal] = useState(0);
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [paramModalData, setParamModalData] = useState(null);
  const [isParamModalOpen, setIsParamModalOpen] = useState(false);

  const { data, isLoading } = useFetchData<{ data: any[] }>({
    url: "tariffs/tree",
    params: { isParent: true, limit: 30 },
  });

  const getSlidesPerView = () => {
    if (typeof window === "undefined") return 4;
    const width = window.innerWidth||1024;
    if (width >= 1024) return 4;
    if (width >= 768) return 3;
    if (width >= 480) return 2;
    return 1;
  };

  const slidesPerView = getSlidesPerView();
  const isEnd = currentSlideIndex >= (data?.data as any)?.length - slidesPerView;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const mainSwiperRef = useRef<any>(null);
  const modalSwiperRef = useRef<any>(null);

  // Custom wheel handler for main Swiper
  useEffect(() => {
    const swiperEl = document.querySelector(".main-swiper-container");
    if (!swiperEl) return;
    let canScroll = true;
    let scrollDirection: string | null = null;

    const handleWheel = (e: WheelEvent) => {
      const wheelEvent = e as WheelEvent;
      if (!mainSwiperRef.current) return;
      const swiper = mainSwiperRef.current;
      const isAtBeginning = swiper.isBeginning;
      const isAtEnd = swiper.isEnd;
      if (!canScroll) {
        if (
          (e.deltaY > 0 && scrollDirection === "next") ||
          (e.deltaY < 0 && scrollDirection === "prev")
        ) {
          if ((e.deltaY < 0 && isAtBeginning) || (e.deltaY > 0 && isAtEnd)) {
            return;
          }
          e.preventDefault();
        }
        return;
      }
      if ((e.deltaY < 0 && isAtBeginning) || (e.deltaY > 0 && isAtEnd)) {
        return;
      }
      e.preventDefault();
      canScroll = false;
      if (e.deltaY > 0) {
        swiper.slideNext();
        scrollDirection = "next";
      } else if (e.deltaY < 0) {
        swiper.slidePrev();
        scrollDirection = "prev";
      }
      setTimeout(() => {
        canScroll = true;
        scrollDirection = null;
      }, 400);
    };
    swiperEl.addEventListener<any>("wheel", handleWheel, { passive: false });
    return () => swiperEl.removeEventListener<any>("wheel", handleWheel);
  }, []);

  // Custom wheel handler for modal Swiper
  useEffect(() => {
    const swiperEl = document.querySelector(".modal-swiper-container");
    if (!swiperEl) return;
    let canScroll = true;
    let scrollDirection: string | null = null;
    const handleWheel = (e: WheelEvent) => {
      if (!modalSwiperRef.current) return;
      const swiper = modalSwiperRef.current;
      const isAtBeginning = swiper.isBeginning;
      const isAtEnd = swiper.isEnd;
      if (!canScroll) {
        if (
          (e.deltaY > 0 && scrollDirection === "next") ||
          (e.deltaY < 0 && scrollDirection === "prev")
        ) {
          if ((e.deltaY < 0 && isAtBeginning) || (e.deltaY > 0 && isAtEnd)) {
            // Let page scroll
            return;
          }
          e.preventDefault();
        }
        return;
      }
      if ((e.deltaY < 0 && isAtBeginning) || (e.deltaY > 0 && isAtEnd)) {
        // Let page scroll
        return;
      }
      e.preventDefault();
      canScroll = false;
      if (e.deltaY > 0) {
        swiper.slideNext();
        scrollDirection = "next";
      } else if (e.deltaY < 0) {
        swiper.slidePrev();
        scrollDirection = "prev";
      }
      setTimeout(() => {
        canScroll = true;
        scrollDirection = null;
      }, 400);
    };
    swiperEl.addEventListener<any>("wheel", handleWheel, { passive: false });
    return () => swiperEl.removeEventListener<any>("wheel", handleWheel);
  }, [selectedItem]);

  return {
    data: get(data, "data", []),
    isLoading,
    currentSlideIndex,
    setCurrentSlideIndex,
    currentSlideIndexModal,
    setCurrentSlideIndexModal,
    selectedItem,
    setSelectedItem,
    paramModalData,
    setParamModalData,
    isParamModalOpen,
    setIsParamModalOpen,
    t,
    locale,
    isEnd,
    scrollToTop,
    mainSwiperRef,
    modalSwiperRef,
    fileUrl,
  };
};
