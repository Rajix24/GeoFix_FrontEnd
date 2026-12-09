import { deleteSite, GetOneSite } from "@/apis/Site.api";
import DaynamicTable from "@/components/table";
import { getUserFromCookies } from "@/utils/GestionCookies";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

export default function Sites() {
  const navigate = useNavigate();
  const [Sites, setSites] = useState([]);
    const GetSites = async () => {
      const user = getUserFromCookies();
      const UserSites = await GetOneSite(user.id);
      setSites(UserSites);
    };
  useEffect(() => {
    GetSites();
  }, []);

  //   enum: ["pending", "active", "inactive", "completed", "archived"],
  const TableData = {
    data: Sites,
    columns: ["name", "description", "title", "status", "createdAt"],
    actions: [
      {
        name: "Vue",
        action: (site) => {
          navigate(`/client/show_site/${site._id}`);
        },
      },
      {
        name: "Edit",
        action: (site) => {
          navigate(`/client/edit_site/${site._id}`);
        },
      },
      {
        name: "delete",
        action: async (site) => {
          try{
            const message = await deleteSite(site._id)
            GetSites()
          }catch(error){
            console.log(error)
          }

        },
      },
    ],
  };
  return (
    <div>
      <Button
        className="my-3 "
        onClick={() => {
          navigate("/client/create_site");
        }}
      >
        Create Sites
      </Button>
      <DaynamicTable obj={TableData} />
    </div>
  );
}
