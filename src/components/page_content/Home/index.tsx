"use client";

import { FC } from "react";
import {
  Button,
  Select,
  DateRangePicker,
  // Map
} from "@/components";
import { useHome } from "./useHome";

const Home: FC = () => {
  const {
    selectedUnit,
    onSelectCategory,
    units,
    startDate,
    endDate,
    setStartDate,
    setEndDate,
    // showMap,
    handleGenerate,
  } = useHome();

  return (
    <div className="w-full flex justify-center">
      <div className="flex flex-col md:w-[600px] h-fit bg-white box-shadow">
        <div className="flex flex-col gap-6 py-10 px-6.5">
          <p className="title">Route report</p>

          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <p className="subtitle">Vehicle number</p>
              <Select
                value={selectedUnit?.unit_id}
                className="w-[380px]"
                options={units}
                onChange={onSelectCategory}
              />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <p className="subtitle">Period</p>

            <DateRangePicker
              startDate={startDate}
              endDate={endDate}
              onStartChange={setStartDate}
              onEndChange={setEndDate}
            />
          </div>
        </div>

        {/* showMap && <Map route={route} /> */}

        <div className="flex items-center justify-end mt-auto py-4 px-6 bg-light-gray">
          <Button label="generate" onClick={handleGenerate} />
        </div>
      </div>
    </div>
  );
};

export default Home;
