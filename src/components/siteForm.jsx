import {
  useMapEvents,
  MapContainer,
  Marker,
  Popup,
  TileLayer,
} from "react-leaflet";

import Cookies from "js-cookie";
import "leaflet/dist/leaflet.css";
import { icon } from "leaflet";
import { useState } from "react";
import DaynamicForm from "@/components/daynamicForm";
import { PostSite } from "@/apis/Site.api";
import { useNavigate } from "react-router";
import Map from '@/components/map'

// function MapEvents({ onLocationSelect }) {
//   useMapEvents({
//     click(e) {
//       const { lat, lng } = e.latlng;
//       console.log("Lat:", lat);
//       console.log("Lng:", lng);

//       onLocationSelect({ lat, lng });
//     },
//   });

//   return null;
// }

export default function SiteForm() {
  const [position, setPosition] = useState(null);
  const navigate = useNavigate();
  const user = JSON.parse(Cookies.get("user"));
  if (!user) {
    navigate("/auth/login");
  }
  const handlePosition = ({ lat, lng }) => {
    setPosition({ lat: lat, lng: lng });
  };
  const formMapSite = async (e) => {
    e.preventDefault();

    if (!position) {
      alert("Please select a location on the map");
      return;
    }

    const formData = Object.fromEntries(new FormData(e.target));

    console.log("Possition", position);
    const siteData = {
      ...formData,
      client: user.id,
      location: {
        type: "Point",
        coordinates: [position.lat, position.lng],
      },
    };

    console.log("Site data:", siteData);
    const result = await PostSite(siteData);
    console.log(result);
    if (!result) {
      console.log("error data is not comming from backend");
    }
    navigate("/client/sites");
  };
  const inputsSites = {
    title: "Add Site",
    inputs: [
      {
        name: "name",
        type: "text",
        label: "Site Name",
        placeholder: "Enter site name",
        required: true,
      },
      {
        name: "title",
        type: "text",
        label: "Site Title",
        placeholder: "Enter site title",
        required: true,
      },
      {
        name: "description",
        type: "textarea",
        label: "Description",

        placeholder: "Describe this site",
        required: true,
      },
    ],
    actions: "Add Site",
    handleForm: formMapSite,
  };
// that is for im port icons to map 
  const costumIcon = new icon({
    // iconUrl: "location.png",
    iconSize: [38, 38],
  });
  return (
    <div className="flex flex-col gap-5">
      <Map position={position} onhandle={true}  handleEvent={handlePosition} />
      <DaynamicForm obj={inputsSites} />
    </div>
  );
}
