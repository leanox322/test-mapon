import { UnitDto } from "@/types/dto";

export interface GetUnitsQueryParams {
  unit_id: string;
  car_number: string;
  include: string | string[];
  empty_box_id: boolean;
}

export interface GetUnitsResponse {
  data: {
    units: UnitDto[];
  };
}
