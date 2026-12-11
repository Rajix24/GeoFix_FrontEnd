import { CreateIntervention } from "@/apis/intervenstion";
import { getOneSite } from "@/apis/Site.api";
import Map from "@/components/map";
import { Button } from "@/components/ui/button";
import { getUserFromCookies } from "@/utils/GestionCookies";
import userCurrentLocalisation from "@/utils/postionLive";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";

export default function TechnicienShow() {
  const [site, setSite] = useState({});
  const [userLocalistation, setUserLocalisation] = useState(null);
    const navigate = useNavigate()
  const { id } = useParams();


  useEffect(() => {
    const getCurrentSite = async () => {
      const data = await getOneSite(id);
      setSite(data.site[0]);
    };
    getCurrentSite();
  }, []);


  
  useEffect(() => {
    let isMounted = true;
    userCurrentLocalisation().then((result) => {
      if (isMounted) setUserLocalisation(result);
    });

    return () => {
      isMounted = false;
    };
  }, []);

  const postion = [site.location?.coordinates, userLocalistation]

  const addIntervention = async () => {
    const user = getUserFromCookies();
    if (!user) {
      return (
        <>
          <ErrordComponent message="error you need to log in " />
          <Link to="/auth/login">Login Page</Link>
        </>
      );
    }

    console.log(user.id); // wehave user id
    console.log(site); //we have site in it (id)
    console.log("status is pandding"); // status by default
    console.log(userLocalistation); 

    //     const siteData = {
    //   ...formData,
    //   client: user.id,
    //   location: {
    //     type: "Point",
    //     coordinates: [position.lat, position.lng],
    //   },
    // };
    const localisation ={
        location: {
            type: "Point",
            coordinates: userLocalistation
        }
    }
// I will add status and I will add the creation day 
// default
    const obj = {
        ...localisation,
        technicien: user.id,
        site: site._id,
        client:site.client,
    }
    console.log("obj =>",obj)
    CreateIntervention(obj)
    navigate("/technicien/interventions")
  };
  return (
    <div className=" flex flex-col gap-3">
      <section className="space-y-2">
        <div className="flex justify-between">
          <div className="">
            <h1 className="text-xl font-semibold">Site location</h1>
            <p className="text-sm text-muted-foreground">
              Click the map to update the location.
            </p>
          </div>
        </div>
        <Map position={postion} />
      </section>

      <section className="rounded-xl border bg-card p-6 shadow-sm space-y-4">
        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            site name
          </p>
          <h2 className="text-2xl font-bold tracking-tight">{site.name}</h2>
        </div>

        <div className="border-t pt-4 space-y-2">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Title
          </p>
          <h3 className="text-lg font-semibold">{site.title}</h3>
        </div>

        <div className="border-t pt-4 space-y-2">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Description
          </p>
          <p className="text-sm leading-7 text-muted-foreground whitespace-pre-wrap">
            {site.description}
          </p>
        </div>
        <div className="actions">
          {/* this action will auto matich take the user to the page intervention to see the site that is current taked and started  */}
          {/* as designe it will be like cards that hold information of intrevention */}

          <Button
            onClick={() => {
              addIntervention();
            }}
          >
            Action
          </Button>
        </div>
      </section>
    </div>
  );
}
