// ADD EVERYTHING TO SINGLE DTO FOR TIME ECONOMY
// MAY BE INACCURACIES IN THESE TYPES

import {
  UnitStateName,
  MovementStateName,
  FuelConsumptionMeasurement,
  FuelTypeCode,
  PowerStatus,
  FuelMetrics,
  UnitType,
  RelayType,
  BinaryFlag,
} from "@/types/enums";

export type ISO8601 = string;

export type TimestampValue<T = number | string> = {
  gmt: ISO8601;
  value: T;
};

export interface UnitState {
  name: UnitStateName;
  start: ISO8601;
  duration: number;
  debug_info: {
    msg: string;
    data: {
      battery: string;
      last_voltage: string;
      power_status: PowerStatus;
      power_status_gmt: string;
      last_data: number;
    };
  };
}

export interface MovementState {
  name: MovementStateName;
  start: ISO8601;
  duration: number;
}

export interface AvgFuelConsumption {
  norm: number;
  measurement: FuelConsumptionMeasurement;
}

export interface DeviceInfo {
  id: number;
  serial_number: string;
  imei: number;
  sim: string;
}

export interface IoDin {
  no: number;
  label: string;
  state: BinaryFlag;
}

export interface ConnectedInfo {
  unit_id: string;
  type: string;
  location: { lat: string; lng: string };
}

export interface FuelReading {
  type: string;
  metrics: FuelMetrics;
  value: number;
  last_update: ISO8601;
}

export interface FuelTank {
  total_vol: number | null;
  [key: `fuel_tank_vol_${number}`]: number | null | undefined;
}

export interface InObjects {
  objects: { object_id: string; name: string }[];
}

export type SensorMap = Record<string, TimestampValue<number>>;

export interface CanValues {
  odom: TimestampValue<string>;
  fuel_total: TimestampValue<string>;
  engine_hours: TimestampValue<string>;
}

export interface Weights {
  axis: Record<string, TimestampValue<string | number>>;
  combination_weight: TimestampValue<string | number>;
  powered_weight: TimestampValue<string | number>;
}

export interface ReeferCompartment {
  flags: { flag: TimestampValue<number> };
  hours: {
    diesel: TimestampValue<number>;
    electric: TimestampValue<number>;
    standby: TimestampValue<number>;
  };
  mode: {
    power: TimestampValue<number>;
    run: TimestampValue<number>;
    speed: TimestampValue<number>;
  };
  temperature: {
    return: TimestampValue<number>;
    setpoint: TimestampValue<number>;
    supply: TimestampValue<number>;
    cargowatch_rear: TimestampValue<number>;
    cargowatch_return: TimestampValue<number>;
  };
  state: TimestampValue<string>;
}

export type ReeferInfo = {
  [compartmentId: `${number}`]: ReeferCompartment;
} & {
  refrigerator_communication_type: string;
  refrigerator_compartment_count: string;
  refrigerator_type: string;
};

export interface DriverInfo {
  id: string;
  name: string;
  phone: string;
  ibutton: string;
  tacho_id: string;
}

export interface RelaysInfo {
  relay_id: string;
  relay_state: BinaryFlag;
  type: RelayType;
  title: string;
  inverted: BinaryFlag;
  control_while_moving: BinaryFlag;
  enabled: BinaryFlag;
}

export interface ApplicationField {
  id: number;
  application_id: number;
  level: string;
  type: string;
  title: string;
  title_translation: string | null;
  unique_per_company: boolean;
  value: string;
  created_at: ISO8601;
  updated_at: ISO8601;
}

export interface TachographDriver {
  tacho_card: TimestampValue<number>;
  tacho_id: TimestampValue<string>;
}

export interface Tachograph {
  driver1: TachographDriver;
  driver2: TachographDriver;
}

export interface SavedValue {
  key: string;
  value: string;
  gmt: string;
}

export interface CO2Emissions {
  value: string;
  metrics: "g/km" | string;
}

export interface TechnicalDetails {
  stage_classification: string;
  emission_class: string;
  gross_weight: number;
  make_year: string;
  make_month: string;
  power_ps: number;
  power_kw: number;
  cubic_capacity: number;
  co2_emissions: CO2Emissions;
}

export interface EvValues {
  ev_charging: TimestampValue<number>;
  ev_charger_connected: TimestampValue<number>;
  can_ev_battery_rel: TimestampValue<number>;
  can_ev_battery_abs: TimestampValue<number>;
}

export interface UnitDto {
  unit_id: number;
  box_id: number;
  company_id: number;
  country_code: string;
  label: string;
  number: string;
  shortcut: string;
  vehicle_title: string;
  car_reg_certificate: string;
  vin: string;
  type: UnitType;
  icon: string;

  lat: number;
  lng: number;
  direction: number;
  speed: number;
  mileage: number;
  last_update: ISO8601;
  ignition_total_time: number;

  state: UnitState;
  movement_state: MovementState;

  fuel_type: FuelTypeCode;
  avg_fuel_consumption: AvgFuelConsumption;

  created_at: ISO8601;

  supply_voltage: TimestampValue<number>;
  battery_voltage: TimestampValue<number>;

  device: DeviceInfo;
  io_din: IoDin[];

  connected: ConnectedInfo;

  fuel: FuelReading[];
  fuel_tank: FuelTank;

  in_objects: InObjects;

  temperature: SensorMap;
  ambienttemp: TimestampValue<number>;
  humidity: SensorMap;

  can: CanValues;
  weights: Weights;

  reefer: ReeferInfo;

  drivers: {
    driver1: DriverInfo;
    driver2: DriverInfo;
    [k: string]: DriverInfo | undefined;
  };

  relays: RelaysInfo[];

  application_fields: ApplicationField[];

  tachograph: Tachograph;

  saved_values: SavedValue[];

  technical_details: TechnicalDetails;

  ev_values: EvValues;
}
