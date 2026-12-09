import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { getOneSite, updateSite } from "@/apis/Site.api";
import DaynamicForm from "@/components/daynamicForm";
import Map from "@/components/map";

export default function EditSite() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [site, setSite] = useState(null);
  const [position, setPosition] = useState(null);

  useEffect(() => {
    async function loadSite() {
      try {
        const result = await getOneSite(id);
        const loadedSite = result?.site?.[0];
        setSite(loadedSite);
        const coordinates = loadedSite.location.coordinates;
        if (coordinates.length >= 2) {
          setPosition({ lat: coordinates[0], lng: coordinates[1] });
        }
      } catch (error) {
        throw new Error("data is not comming");
      }
    }

    loadSite();
  }, []);

  const handlePosition = ({ lat, lng }) => setPosition({ lat, lng });

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!position) {
      throw new Error("Select the site location on the map.");
    }
    const formData = Object.fromEntries(new FormData(event.currentTarget));
    const siteData = {
      ...formData,
      client: site.client,
      location: {
        type: "Point",
        coordinates: [position.lat, position.lng],
      },
    };

    try {
        await updateSite(id, siteData);
        navigate("/client/sites");
    } catch (error) {
      console.log(error);
    }
  };

  const inputsSite = {
    title: "Edit site",
    inputs: [
      {
        name: "name",
        type: "text",
        label: site? site.name: "Name",
        placeholder: "Enter site name",
        value: "name",
        required: true,
      },
      // I need input select for the status of the sites to change
      {
        name: "title",
        type: "text",
        label: "Title",
        placeholder: "Enter site title",
        value: site ? site.title : "title",
        required: true,
      },
      {
        name: "description",
        type: "textarea",
        label: "Description",
        placeholder: "Describe this site",
        value: site? site.description : "description"  ,
        required: true,
      },
    ],
    actions: "Save changes",
    handleForm: handleSubmit,
  };

  return (
    <div className=" flex flex-col gap-3">
      <section className="space-y-2">
        <h1 className="text-xl font-semibold">Site location</h1>
        <p className="text-sm text-muted-foreground">
          Click the map to update the location.position
        </p>
        <Map position={position} handleEvent={handlePosition} onhandle={true} />
      </section>
    {site && <DaynamicForm obj={inputsSite} />}
    </div>
  );
}
