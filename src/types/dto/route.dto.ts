export interface RoutePoint {
  lat: number;
  lng: number;
  gmt: string;
  speed: number;
}

export interface DecodedRoute {
  points: RoutePoint[];
}

export interface RouteEndpoint {
  time: string;
  address?: string;
  lat?: number;
  lng?: number;
}

export interface RouteDto {
  type: string;
  route_id: number;
  start: RouteEndpoint;
  end: RouteEndpoint;
  avg_speed?: number;
  max_speed?: number;
  distance: number;
  decoded_route?: DecodedRoute;
}
