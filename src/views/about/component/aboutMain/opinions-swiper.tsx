"use client";
import * as React from "react";
import { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import { VideoPlayer } from "@/components";
import { OpinionChecvornRightIcon } from "@/assets/icons/opinion-checvorn-right-icon";
import { OpinionChevronLeftIcon } from "@/assets/icons/opinion-chevron-left-icon";
import { hoc } from "@/utils";
import { useAboutProps } from "../../props/useAboutProps";

export const OpinionsSwiper = hoc(useAboutProps, (props) => {
  const { getData, locale } = props;
  const items = getData([6, 7, 8]);

  const swiperRef = useRef<SwiperType | null>(null);
  const [active, setActive] = useState(0);
  const [fade, setFade] = useState(false);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);
  const [tailOffset, setTailOffset] = useState<number>(0);
  const sliderWrapRef = useRef<HTMLDivElement | null>(null);

  // Playing states
  const [playingIndex, setPlayingIndex] = useState<number | null>(null);
  const videoRefs = useRef<any>([]);

  // Stable text height
  const leftColRef = useRef<HTMLDivElement | null>(null);
  const sizerRef = useRef<HTMLDivElement | null>(null);
  const [stableHeight, setStableHeight] = useState<number>(0);

  const recalcHeight = () => {
    const sizer = sizerRef.current;
    if (!sizer) return;
    let max = 0;
    const children = Array.from(sizer.children) as HTMLElement[];
    for (const el of children) {
      const h = el.getBoundingClientRect().height;
      if (h > max) max = h;
    }
    setStableHeight(Math.max(220, Math.ceil(max)));
  };

  useEffect(() => {
    recalcHeight();
    const ro =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => recalcHeight())
        : null;
    if (ro && leftColRef.current) ro.observe(leftColRef.current);
    const onWin = () => recalcHeight();
    window.addEventListener("resize", onWin);
    return () => {
      window.removeEventListener("resize", onWin);
      if (ro && leftColRef.current) ro.unobserve(leftColRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const getSlidesPerView = (vw: number) => {
      if (vw >= 1280) return 1.35;
      if (vw >= 1024) return 1.18;
      if (vw >= 768) return 1.25;
      if (vw >= 640) return 1.1;
      if (vw >= 480) return 1.05;
      if (vw >= 360) return 1;
      return 1;
    };
    const recompute = () => {
      const el = sliderWrapRef.current;
      if (!el) return;
      const vw = window.innerWidth;
      const spv = getSlidesPerView(vw);
      const containerWidth = el.clientWidth || 0;
      if (containerWidth === 0) return;
      const slideWidth = containerWidth / spv;
      const offset = Math.max(0, (spv - 1) * slideWidth);
      setTailOffset(Math.round(offset));
    };
    recompute();
    window.addEventListener("resize", recompute);
    return () => window.removeEventListener("resize", recompute);
  }, []);

  // Fade text on change
  useEffect(() => {
    setFade(true);
    const t = setTimeout(() => setFade(false), 220);
    return () => clearTimeout(t);
  }, [active]);

  const syncButtons = (s: SwiperType | null = swiperRef.current) => {
    if (!s) return;
    setIsBeginning(s.isBeginning);
    setIsEnd(s.isEnd);
  };

  const pauseAnyPlaying = () => {
    if (playingIndex !== null) {
      const v = videoRefs.current[playingIndex];
      if (v) {
        v.pause();
        v.currentTime = 0;
      }
      setPlayingIndex(null);
    }
  };

  const goPrev = () => {
    if (isBeginning) return;
    pauseAnyPlaying();
    swiperRef.current?.slidePrev();
    syncButtons();
  };

  const goNext = () => {
    if (isEnd) return;
    pauseAnyPlaying();
    swiperRef.current?.slideNext();
    syncButtons();
  };

  const onSlideChange = (s: SwiperType) => {
    setActive(s.activeIndex);
    if (playingIndex !== null && playingIndex !== s.activeIndex) {
      pauseAnyPlaying();
    }
    syncButtons(s);
  };

  const current = items[active];

  const TextBlock = ({ item }: { item: any }) => (
    <div className="w-full">
      <h2 className="text-[clamp(1.25rem,2vw,1.75rem)] font-semibold tracking-tight">
        {item?.title[locale]}
      </h2>
      <p
        className="text-Bodytext_color font-light"
        dangerouslySetInnerHTML={{
          __html: item?.description[locale],
        }}
      ></p>
    </div>
  );

  return (
    <>
      {items?.length > 0 && (
        <section className="w-full py-[60px] lg:py-[120px] ">
          <div className="mx-auto rounded-[28px]">
            <div className="grid gap-8 px-3 md:gap-10 lg:gap-x-[160px] lg:grid-cols-2">
              {/* Left: Text first on mobile/tablet */}
              <div
                className="order-1 lg:ml-[85px] bigDesktop:ml-[275px]"
                ref={leftColRef}
              >
                {/* Fixed-height wrapper; inner text fades */}
                <div
                  className="relative"
                  style={{
                    height: stableHeight ? `${stableHeight}px` : undefined,
                  }}
                >
                  <div
                    className={`absolute inset-0 transition-opacity duration-300 ${
                      fade ? "opacity-0" : "opacity-100"
                    }`}
                    aria-live="polite"
                    aria-atomic="true"
                  >
                    <TextBlock item={current} />
                  </div>

                  {/* Offscreen sizer to lock height */}
                  <div
                    ref={sizerRef}
                    className="invisible absolute left-[-9999px] top-0 block w-full"
                    aria-hidden="true"
                  >
                    {items.map((it: any) => (
                      <div key={"sizer-" + it.id} className="mb-0">
                        <TextBlock item={it} />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Controls outside the fading wrapper */}
                <div className="mt-7 lg:mt-[60px] flex gap-3">
                  <button
                    onClick={goPrev}
                    disabled={isBeginning}
                    aria-disabled={isBeginning}
                    className={`h-10 w-10 flex items-center justify-center rounded-full transition-colors ${
                      isBeginning ? "bg-[#4F5561]" : "bg-prm"
                    }`}
                    aria-label="Previous testimonial"
                    type="button"
                  >
                    <OpinionChevronLeftIcon />
                  </button>
                  <button
                    onClick={goNext}
                    disabled={isEnd}
                    aria-disabled={isEnd}
                    className={`h-10 w-10 flex items-center justify-center rounded-full transition-colors ${
                      isEnd ? "bg-[#4F5561]" : "bg-prm"
                    }`}
                    aria-label="Next testimonial"
                    type="button"
                  >
                    <OpinionChecvornRightIcon />
                  </button>
                </div>
              </div>

              {/* Right: Slider — mobile/tablet full-width inside card; desktop sticks to right edge */}
              <div
                ref={sliderWrapRef}
                className="order-2 mx-0 sm:mx-0 md:mx-0 md:w-full overflow-hidden lg:ml-auto lg:w-[min(45vw,1120px)]"
              >
                <Swiper
                  onSwiper={(s) => {
                    swiperRef.current = s;
                    requestAnimationFrame(() => syncButtons(s));
                  }}
                  onSlideChange={onSlideChange}
                  onResize={() => {
                    syncButtons();
                    recalcHeight();
                    // Recompute the trailing offset on container resize
                    if (sliderWrapRef.current) {
                      const el = sliderWrapRef.current;
                      const vw = window.innerWidth;
                      const spv =
                        vw >= 1280
                          ? 1.35
                          : vw >= 1024
                          ? 1.18
                          : vw >= 768
                          ? 1.25
                          : vw >= 640
                          ? 1.1
                          : vw >= 480
                          ? 1.05
                          : 1;
                      const containerWidth = el.clientWidth || 0;
                      if (containerWidth) {
                        const slideWidth = containerWidth / spv;
                        setTailOffset(
                          Math.round(Math.max(0, (spv - 1) * slideWidth))
                        );
                      }
                    }
                  }}
                  // Better touch feel on mobile
                  grabCursor
                  centeredSlides={false}
                  spaceBetween={12}
                  slidesPerView={1} // mobile: no peeking, fully contained
                  slidesOffsetAfter={tailOffset}
                  breakpoints={{
                    360: { slidesPerView: 1, spaceBetween: 12 },
                    480: { slidesPerView: 1.05, spaceBetween: 14 },
                    640: { slidesPerView: 1.1, spaceBetween: 16 },
                    768: { slidesPerView: 1.25, spaceBetween: 18 },
                    1024: { slidesPerView: 1.18, spaceBetween: 20 },
                    1280: { slidesPerView: 1.35, spaceBetween: 24 },
                  }}
                  className="overflow-hidden rounded-l-[28px]"
                >
                  {items.map((item: any, index: number) => {
                    return (
                      <SwiperSlide key={item.id}>
                        <div>
                          <VideoPlayer
                            src={item?.picture_url}
                            className="w-full max-h-[360px] lg:h-[400px]"
                          />
                        </div>
                      </SwiperSlide>
                    );
                  })}
                </Swiper>
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
});