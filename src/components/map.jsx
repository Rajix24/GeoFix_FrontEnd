import "leaflet/dist/leaflet.css";
import { useEffect } from "react";
import {
  useMapEvents,
  MapContainer,
  Marker,
  Popup,
  TileLayer,
} from "react-leaflet";

export default function Map({ position, handleEvent = null, onhandle }) {
  function MapEvents({ onLocationSelect }) {
    useMapEvents({
      click(e) {
        const { lat, lng } = e.latlng;
        onLocationSelect({ lat, lng });
      },
    });

    return null;
  }
  const defaultPosition = [31.6295, -7.9811];

  const toCoordinates = (value) => {
    const coordinates = Array.isArray(value)
      ? value
      : value && typeof value === "object"
        ? [value.lat, value.lng]
        : null;

    if (
      !coordinates ||
      coordinates.length < 2 ||
      coordinates[0] == null ||
      coordinates[1] == null
    ) {
      return null;
    }

    return [Number(coordinates[0]), Number(coordinates[1])];
  };

  const getPositions = (position) => {
    
    if (!Array.isArray(position))
      return toCoordinates(position) ? [toCoordinates(position)] : [];
    if (position.length >= 2 && !Array.isArray(position[0])) {
      const coordinates = toCoordinates(position);
      return coordinates ? [coordinates] : [];
    }
    return position.map(toCoordinates).filter(Boolean);
  };
  const positions = getPositions(position);
  const mapCenter = positions[0]? positions[0]: [4.6295, 0.9811];

  console.log("map center",mapCenter)
  console.log("position 0",position[0])

  return (
    positions[0] &&
    <MapContainer
      center={mapCenter}
      zoom={10}
      minZoom={3}
      maxZoom={19}
      scrollWheelZoom={true}
      style={{
        height: "500px",
        width: "100%",
      }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {onhandle && <MapEvents onLocationSelect={handleEvent} />}
      {positions.map((pos, index) => (
        <Marker key={index} position={pos}>
          <Popup>
            {positions.length > 1
              ? `Location ${index + 1}`
              : "Selected location"}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
