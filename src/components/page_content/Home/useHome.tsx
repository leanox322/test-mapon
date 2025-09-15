"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import { UnitApi, RouteApi } from "@/lib/api";
import { UnitDto, RouteDto } from "@/types/dto";

export const useHome = () => {
  const [units, setUnits] = useState<UnitDto[]>([]);
  const [selectedUnit, setSelectedUnit] = useState<UnitDto | null>(null);
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(new Date());
  const [route, setRoute] = useState<RouteDto[] | null>(null);
  const [showMap, setShowMap] = useState(false);

  const unitApi = useMemo(() => new UnitApi(), []);
  const routeApi = useMemo(() => new RouteApi(), []);

  useEffect(() => {
    const fetchUnits = async () => {
      try {
        const { data } = await unitApi.getUnits();

        setUnits(data.data.units);
      } catch (err) {
        console.log("failed to fetch units: ", err);
      }
    };
    fetchUnits();
  }, [unitApi]);

  useEffect(() => {
    const fetchRoute = async () => {
      try {
        if (startDate && selectedUnit) {
          const { data } = await routeApi.getRoutes({
            include: "polyline",
            from: startDate,
            till: endDate || new Date(),
            unit_id: selectedUnit.unit_id,
          });

          // got error 1006  Method not available so working blindfolded now
          setRoute(data.data.units[0].routes);
        }
      } catch (err) {
        console.log("failed to fetch route: ", err);
      }
    };

    fetchRoute();
  }, [routeApi, selectedUnit, endDate, startDate]);

  const onSelectCategory = useCallback((unit: UnitDto) => {
    setSelectedUnit(unit);
    setStartDate(new Date(unit.created_at));
  }, []);

  const handleGenerate = () => {
    if (selectedUnit) {
      setShowMap(true);
    }
  };

  return {
    units,
    selectedUnit,
    onSelectCategory,
    startDate,
    endDate,
    setStartDate,
    setEndDate,
    handleGenerate,
    showMap,
    route,
  };
};
