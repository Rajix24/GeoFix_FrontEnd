import { deleteSite, getOneSite } from "@/apis/Site.api";
import Map from "@/components/map";
import { Edit, Trash } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";



export default function ShowSite() {
    const navigate = useNavigate()
  const [Site, setSite] = useState({});
  const { id } = useParams();
  useEffect(() => {
    const GetSite = async () => {
      const site = await getOneSite(id);
      setSite(site.site[0]);
    };
    GetSite();
  }, []);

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
         <button onClick={()=>{navigate(`/client/edit_site/${Site._id}`)}}><Edit size={20}/></button> 
        </div>
        <Map position={Site.location?.coordinates} />
      </section>

      <section className="rounded-xl border bg-card p-6 shadow-sm space-y-4">
        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Site name
          </p>
          <h2 className="text-2xl font-bold tracking-tight">{Site.name}</h2>
        </div>

        <div className="border-t pt-4 space-y-2">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Title
          </p>
          <h3 className="text-lg font-semibold">{Site.title}</h3>
        </div>

        <div className="border-t pt-4 space-y-2">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Description
          </p>
          <p className="text-sm leading-7 text-muted-foreground whitespace-pre-wrap">
            {Site.description}
          </p>
        </div>
      </section>
      <section>
        <button
        className="p-2 hover:bg-red-500 hover:text-white transition-colors rounded-md border-0"
        onClick={async ()=>{ 
                  try{
                    const message = await deleteSite(Site._id)
                    navigate("/client/sites")
                  }catch(error){
                    console.log(error)
                  }
                }}>
            <Trash size={20}/>
        </button>
      </section>
    </div>
  );
}
