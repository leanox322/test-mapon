import { ApiClient } from "@/lib/api";
import { AxiosResponse } from "axios";
import { HttpMethod } from "@/types/enums";
import { GetRoutesQueryParams, GetRoutesResponse } from "./types";

class RouteApi extends ApiClient {
  constructor() {
    super("unit");
  }

  getRoutes = (
    queryParams: GetRoutesQueryParams
  ): Promise<AxiosResponse<GetRoutesResponse>> => {
    return this.buildQuery(
      HttpMethod.Get,
      {
        params: {
          ...queryParams,
        },
      },
      "route"
    );
  };
}

export default RouteApi;
