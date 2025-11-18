"use client";

import { useEffect, useRef, useState } from "react";

interface YandexMapProps {
  coordinates: number[][] | undefined | null;
}

export const DriverCitiesMap = ({ coordinates }: YandexMapProps) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const [scriptLoaded, setScriptLoaded] = useState(false);
  const mapInstance = useRef<any>(null);
  const didInitRef = useRef(false);

  // Programmatically load Yandex Maps script once
  useEffect(() => {
    if (typeof window === "undefined") return;
    const w = window as any;
    if (w.ymaps) {
      setScriptLoaded(true);
      return;
    }
    if (!w.__ymapsLoaderPromise) {
      w.__ymapsLoaderPromise = new Promise<void>((resolve, reject) => {
        const script = document.createElement("script");
        script.src = "https://api-maps.yandex.ru/2.1/?lang=ru_RU";
        script.async = true;
        script.onload = () => resolve();
        script.onerror = (e) => reject(e);
        document.head.appendChild(script);
      }).then(() => {
        return new Promise<void>((resolve) => {
          const checkReady = () => {
            if (w.ymaps && typeof w.ymaps.ready === "function") {
              w.ymaps.ready(() => resolve());
            } else {
              setTimeout(checkReady, 10);
            }
          };
          checkReady();
        });
      });
    }
    w.__ymapsLoaderPromise
      .then(() => setScriptLoaded(true))
      .catch(() => setScriptLoaded(false));
  }, []);

  useEffect(() => {
    if (!scriptLoaded) return;
    if (!coordinates || !Array.isArray(coordinates) || coordinates.length === 0)
      return;
    if (!mapRef.current) return;

    // Clean up previous map instance
    if (mapInstance.current) {
      mapInstance.current.destroy();
      mapInstance.current = null;
      didInitRef.current = false;
    }

    if (typeof window !== "undefined" && (window as any).ymaps) {
      const w = window as any;
      const center = coordinates[0];
      const map = new w.ymaps.Map(mapRef.current, {
        center,
        zoom: 12,
        controls: ["fullscreenControl"],
      });
      mapInstance.current = map;
      didInitRef.current = true;
      coordinates.forEach((coord) => {
        const placemark = new w.ymaps.Placemark(
          coord,
          {},
          {
            preset: "islands#redIcon",
          }
        );
        map.geoObjects.add(placemark);
      });
    }
    // Clean up on unmount
    return () => {
      if (mapInstance.current) {
        mapInstance.current.destroy();
        mapInstance.current = null;
      }
    };
  }, [scriptLoaded, coordinates]);

  return (
    <div
      className="container w-full max-w-[1200px] mx-auto h-[300px] mt-5 md:h-[500px] rounded-lg"
      ref={mapRef}
    />
  );
};