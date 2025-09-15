"use client";

import { useState } from "react";
import { useJsApiLoader } from "@react-google-maps/api";

export const useMap = () => {
  const [map, setMap] = useState<google.maps.Map | null>(null);

  const { isLoaded } = useJsApiLoader({
    id: "google-map-script",
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "",
  });

  const handleMapLoad = (map: google.maps.Map) => {
    setMap(map);
  };

  return {
    isLoaded,
    handleMapLoad,
    map,
  };
};
