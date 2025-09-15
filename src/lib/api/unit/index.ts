import { ApiClient } from "@/lib/api";
import { AxiosResponse } from "axios";
import { HttpMethod } from "@/types/enums";
import { GetUnitsQueryParams, GetUnitsResponse } from "./types";

class UnitApi extends ApiClient {
  constructor() {
    super("unit");
  }

  getUnits = (
    queryParams?: Partial<GetUnitsQueryParams>
  ): Promise<AxiosResponse<GetUnitsResponse>> => {
    return this.buildQuery(
      HttpMethod.Get,
      {
        params: {
          ...queryParams,
        },
      },
      "list"
    );
  };
}

export default UnitApi;
