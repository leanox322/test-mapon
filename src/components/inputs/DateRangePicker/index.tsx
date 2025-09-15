"use client";

import { FC } from "react";
import DatePicker from "react-datepicker";
import { DateRangePickerProps } from "./types";

import "react-datepicker/dist/react-datepicker.css";

const DateRangePicker: FC<DateRangePickerProps> = ({
  startDate,
  endDate,
  onStartChange,
  onEndChange,
}) => {
  return (
    <div className="w-[380px] flex items-center justify-between">
      <div className="flex flex-col gap-1">
        <span className="subtitle">From</span>
        <DatePicker
          selected={startDate}
          onChange={onStartChange}
          selectsStart
          startDate={startDate}
          endDate={endDate}
          maxDate={endDate || undefined}
          minDate={startDate || undefined}
          dateFormat="d.M.yyyy"
          placeholderText="Select date"
          className="date-picker"
          disabled={!startDate}
        />
      </div>

      <div className="flex flex-col gap-1">
        <span className="subtitle">To</span>
        <DatePicker
          selected={endDate}
          onChange={onEndChange}
          selectsEnd
          startDate={startDate}
          endDate={endDate}
          minDate={new Date()}
          dateFormat="d.M.yyyy"
          placeholderText="Today"
          className="date-picker"
          disabled={!startDate}
        />
      </div>
    </div>
  );
};

export default DateRangePicker;
