import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { CalendarDays, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";

import { ClientMyIntervetion } from "@/apis/intervenstion"
import { getUserFromCookies } from "@/utils/GestionCookies"
import { use, useEffect, useState } from "react"
import { useNavigate } from "react-router"

export default function SiteIntervention(){
    const navigate = useNavigate()
    const [listIntervention , setListIntervention] = useState([])
    const user = getUserFromCookies()

    useEffect(()=>{
        const getINterventions = async()=>{
            console.log("id => ",user.id)
            const result = await  ClientMyIntervetion(user.id)
            setListIntervention(result)
        } 
        getINterventions()
    }, [])

    return (
           <div className="flex flex-col gap-4">
      {listIntervention &&
        listIntervention.interventions?.map((intervention) => (
          <Card
            key={intervention._id}
            className="w-full  overflow-hidden transition-shadow hover:shadow-md"
            onClick={() => {
              navigate(`/client/show_intervention/${intervention._id}`, {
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
    )
}