import axios from "axios";

import { HttpMethod } from "@/types/enums";
import type { AxiosResponse } from "axios";

class ApiClient {
  url: string;

  constructor(resource: string) {
    this.url = `${process.env.NEXT_PUBLIC_BASE_API_URL}${resource}`;
  }

  buildQuery = <T>(
    method: HttpMethod,
    params: { data?: any; params?: any } = {},
    prefix?: string
  ): Promise<AxiosResponse<T>> => {
    return axios({
      url: this.getFullUrl(prefix),
      method,
      data: params.data,
      params: {
        ...params.params,
        key: process.env.NEXT_PUBLIC_API_KEY,
      },
    });
  };

  private getFullUrl = (prefix?: string): string => {
    return prefix ? `${this.url}/${prefix}.json` : this.url;
  };
}

export default ApiClient;
