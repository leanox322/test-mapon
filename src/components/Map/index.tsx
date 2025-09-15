// DIDN'T TEST AND POLISH THIS CODE BECAUSE RECEIVED 1006 ERROR AS API RESPONSE

// "use client";

// import { FC, useMemo } from "react";
// import { GoogleMap, Marker, Polyline } from "@react-google-maps/api";
// import { useMap } from "./useMap";
// import { MapProps } from "./types";

// const Map: FC<MapProps> = ({ route }) => {
//   const { isLoaded, map, handleMapLoad } = useMap();

//   const path = useMemo(
//     () =>
//       route.decoded_route?.points.map((p) => ({ lat: p.lat, lng: p.lng })) ||
//       [],
//     [route]
//   );

//   if (!isLoaded) return null;

//   return (
//     <div className="">
//       <GoogleMap
//         onLoad={handleMapLoad}
//         mapContainerStyle={{ width: "100%", height: "400px" }}
//         zoom={12}
//         center={{ lat: route.start.lat, lng: route.start.lng }}
//       >
//         {map && (
//           <>
//             <Marker
//               position={{ lat: route.start.lat, lng: route.start.lng }}
//               label="A"
//             />

//             {route.end.lat && route.end.lng && (
//               <Marker
//                 position={{ lat: route.end.lat, lng: route.end.lng }}
//                 label="B"
//               />
//             )}

//             {path.length > 0 && (
//               <Polyline path={path} options={{ strokeColor: "#1976D2" }} />
//             )}
//           </>
//         )}
//       </GoogleMap>

//       <div className="flex justify-around mt-4 bg-white p-4 shadow">
//         <div>
//           <p className="font-bold">{(route.distance / 1000).toFixed(1)} km</p>
//           <p>Km driven</p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Map;
