import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";
import { CalendarDays, MapPin } from "lucide-react";
import { useEffect, useState } from "react";
import { getAllMyIntervention } from "@/apis/intervenstion";
import { getUserFromCookies } from "@/utils/GestionCookies";
import { useNavigate } from "react-router";
export default function TechnicienInterventions() {
  const obj = {
    name: "name of the site",
    title: "title of site ",
    status: "status of intervention",
    date: "2027-09-08",
  };
  const navigate = useNavigate();
  const [listIntervention, setListIntervention] = useState();
  const current_user = getUserFromCookies();
  useEffect(() => {
    const res = async () => {
      try {
        const data = await getAllMyIntervention(current_user.id);
        setListIntervention(data);
      } catch (error) {
        console.log(error);
      }
    };
    res();
  }, []);

  console.log("my intervention = >", listIntervention); // the is my Intervention is complite comming and created
  return (
    <div className="flex flex-col gap-4">
      {listIntervention &&
        listIntervention.interventions.map((intervention) => (
          <Card
            key={intervention._id}
            className="w-full  overflow-hidden transition-shadow hover:shadow-md"
            onClick={() => {
              navigate(`/technicien/show_intervention/${intervention._id}`, {
                state: { intervention },
              });

              // navigate("/details", { state: { itemId: 42, title: "Sample" } });
            }}
          >
            <CardHeader className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  {intervention.client.first_name +
                    " " +
                    intervention.client.last_name}
                </span>

                <Badge
                  variant={
                    intervention.status === "active" ? "default" : "secondary"
                  }
                >
                  {intervention.status}
                </Badge>
              </div>

              <CardTitle className="text-xl">
                {intervention.site.name}
              </CardTitle>
              <CardDescription className="text-sm">
                {intervention.site.title}
              </CardDescription>
            </CardHeader>

            <CardContent>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <CalendarDays className="size-4" />
                <span>
                  {(() => {
                    const date = new Date(intervention.createdAt);
                    return date.toLocaleString("en-GB", {
                      timeZone: "Africa/Casablanca",
                    });
                  })()}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
    </div>
  );
}
