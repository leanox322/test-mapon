import { RouteDto } from "@/types/dto";

export interface GetRoutesQueryParams {
  from: Date;
  till: Date;
  unit_id?: number | number[];
  include?: string | string[];
  empty_box_id?: boolean;
  driver_id?: number;
  route_types?: string;
  split_routes_on_border_crossing?: number;
}

export interface GetRoutesResponse {
  data: {
    units: {
      unit_id: number;
      routes: RouteDto[];
    }[];
  };
}
