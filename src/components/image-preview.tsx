"use client";
import { useState, useEffect } from "react";
import { X, ZoomIn, ZoomOut, RotateCw, Maximize2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { TooltipButton } from "./tooltip-btn";
import { fileUrl } from "@/constants/data";

interface ImagePreviewProps {
  src: string;
  alt: string;
  className?: string;
  width?: number | null;
  height?: number;
}

const TRANSITION_DURATION_MODAL = 400;
const TRANSITION_DURATION_ELEMENTS = 300;

export const ImagePreview: React.FC<ImagePreviewProps> = (props) => {
  const { src, alt, className } = props;

  const t = useTranslations();
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [scale, setScale] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [isClosing, setIsClosing] = useState(false);

  const openPreview = () => {
    setIsPreviewOpen(true);
    setIsClosing(false);
    document.body.style.overflow = "hidden";
  };

  const closePreview = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsPreviewOpen(false);
      setIsClosing(false);
      document.body.style.overflow = "unset";
      setScale(1);
      setRotation(0);
    }, TRANSITION_DURATION_MODAL);
  };

  // Handle ESC key to close preview
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && isPreviewOpen && !isClosing) {
        closePreview();
      }
    };

    if (isPreviewOpen) {
      document.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isPreviewOpen, isClosing]);

  const handleZoomIn = () => setScale((prev) => Math.min(prev + 0.25, 3));
  const handleZoomOut = () => setScale((prev) => Math.max(prev - 0.25, 0.5));
  const handleRotate = () => setRotation((prev) => prev + 90);

  const handleBackdropClick = () => {
    if (!isClosing) {
      closePreview();
    }
  };

  return (
    <>
      {/* Main Image with Hover Effect */}
      <div
        className={`relative overflow-hidden rounded-2xl cursor-pointer transition-all duration-300 ${className}`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={openPreview}
      >
        <img
          src={fileUrl + src || "/placeholder.svg"}
          alt={alt}
          className={`${className} w-full transition-all rounded-[16px] duration-300 ${
            isHovered ? "scale-105 brightness-75" : "scale-100 brightness-100"
          }`}
        />

        {/* Hover Overlay */}
        <div
          className={`absolute inset-0 rounded-2xl flex items-center justify-center transition-all duration-300 ${
            isHovered ? "bg-black/40" : "bg-transparent"
          }`}
        >
          <div
            className={`transform ${
              isHovered
                ? "opacity-100 scale-100 translate-y-0"
                : "opacity-0 scale-75 translate-y-4"
            }`}
          >
            <div className="bg-white/20 backdrop-blur-md px-6 py-2 rounded-[24px] border border-white/30 shadow-lg flex items-center gap-2">
              <Maximize2 className="w-5 h-5 text-white" />
              <span className="text-white font-semibold">{t("preview")}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Full Preview Modal */}
      {isPreviewOpen && (
        <div
          className={`fixed inset-0 z-50 bg-black/90 backdrop-blur-sm transition-all ease-out ${
            isClosing
              ? `opacity-0 backdrop-blur-none duration-[${TRANSITION_DURATION_MODAL}ms]`
              : `opacity-100 duration-[${TRANSITION_DURATION_MODAL}ms]`
          }`}
        >
          {/* Beautiful Close Button */}
          <button
            onClick={closePreview}
            className={`absolute top-6 right-6 z-20 group transition-all ease-out ${
              isClosing
                ? `opacity-0 scale-75 duration-[${TRANSITION_DURATION_ELEMENTS}ms]`
                : `opacity-100 scale-100 duration-[${TRANSITION_DURATION_ELEMENTS}ms]`
            }`}
            title="Close Preview"
          >
            <div className="bg-black/50 backdrop-blur-md border border-white/20 rounded-full p-3 transition-all duration-200 group-hover:bg-black/70 group-hover:scale-110 group-hover:border-white/40">
              <X className="w-6 h-6 text-white transition-transform duration-200 group-hover:rotate-90" />
            </div>
          </button>

          {/* Image Container with Animation */}
          <div
            className={`flex items-center justify-center w-full h-full p-6 transition-all ease-out ${
              isClosing
                ? `scale-90 opacity-0 duration-[${TRANSITION_DURATION_ELEMENTS}ms]`
                : `scale-70 lg:scale-100 opacity-100 duration-[${TRANSITION_DURATION_ELEMENTS}ms]`
            }`}
            onClick={handleBackdropClick}
          >
            <div
              className="relative max-w-full max-h-full mb-10"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={fileUrl + src || "/placeholder.svg"}
                alt={alt}
                className="w-full mx-auto h-[300px] sm:h-[400px] lg:h-[600px] xl:h-[700px] transition-all duration-300 rounded-[16px]"
                style={{
                  transform: `scale(${scale}) rotate(${rotation}deg)`,
                }}
                draggable={false}
              />
            </div>
          </div>

          {/* Bottom Controls */}
          <div
            className={`absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20 transition-all ease-out ${
              isClosing
                ? `opacity-0 translate-y-4 duration-[${TRANSITION_DURATION_ELEMENTS}ms]`
                : `opacity-100 translate-y-0 duration-[${TRANSITION_DURATION_ELEMENTS}ms]`
            }`}
          >
            <div className="bg-black/50 backdrop-blur-md border border-white/20 rounded-2xl p-2 shadow-2xl">
              <div className="flex items-center gap-2">
                <TooltipButton
                  onClick={handleZoomOut}
                  disabled={scale <= 0.5}
                  icon={
                    <ZoomOut className="w-5 h-5 transition-transform duration-200 group-hover:scale-110" />
                  }
                  tooltip="Zoom Out"
                />

                <div className="px-4 py-2 bg-white/10 rounded-lg border border-white/20">
                  <span className="text-white text-sm font-medium">
                    {Math.round(scale * 100)}%
                  </span>
                </div>

                <TooltipButton
                  onClick={handleZoomIn}
                  disabled={scale >= 3}
                  icon={
                    <ZoomIn className="w-5 h-5 transition-transform duration-200 group-hover:scale-110" />
                  }
                  tooltip="Zoom In"
                />

                <div className="w-px h-8 bg-white/20 mx-1"></div>

                <TooltipButton
                  onClick={handleRotate}
                  icon={
                    <RotateCw className="w-5 h-5 transition-transform duration-200 group-hover:rotate-90" />
                  }
                  tooltip="Rotate"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
