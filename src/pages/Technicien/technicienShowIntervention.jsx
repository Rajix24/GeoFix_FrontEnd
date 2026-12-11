import { getIntervention, startIntervention } from "@/apis/intervenstion";
import Map from "@/components/map";
import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router";
// UI
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  MapPin,
  UserRound,
  Mail,
  FileText,
  Navigation,
  ArrowRight,
  ArrowLeft,
  ClipboardList,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function TechnicienShowIntervention() {
  const [activeButton, setActiveButton] = useState(false);
  const navigate = useNavigate();
  const { id } = useParams();
  const locations = useLocation();
  const [intervention, setIntervention] = useState(
    locations.state?.intervention,
  );
  const { site, client, location } = locations.state?.intervention;
  const position = [location.coordinates, site.location.coordinates];
  console.log("intervention=> ", intervention);
//   const handlerStart = async () => {
//     console.log("name");
//     alert("Button triggered!");
//   };

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        <button onClick={()=>{
            navigate(-1 )
        }}>
            <ArrowLeft></ArrowLeft>
        </button>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <MapPin className="h-5 w-5 text-primary" />
            <h1 className="text-2xl font-bold tracking-tight">Site Details</h1>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            View site information and manage interventions.
          </p>
        </div>

        <Badge variant="outline" className="w-fit rounded-full px-3 py-1">
          Site information
        </Badge>
      </div>
      <Card className="overflow-hidden">
        <CardHeader className="border-b">
          <div className="flex items-center gap-2">
            <Navigation className="h-5 w-5 text-primary" />
            <CardTitle>Site Location</CardTitle>
          </div>
          <CardDescription>
            Click the map to update or select the site location.
          </CardDescription>
        </CardHeader>

        <CardContent className="p-3 sm:p-5">
          <div className="h-[350px] overflow-hidden rounded-lg border">
            <Map position={position} />
          </div>
        </CardContent>
        <CardContent>
          <span
            className={`inline-flex items-center rounded-full px-5 py-2 text-xs font-semibold capitalize
    ${
      intervention.status === "pending"
        ? "bg-amber-100 text-amber-700"
        : intervention.status === "in_progress"
          ? "bg-blue-100 text-blue-700"
          : intervention.status === "completed"
            ? "bg-emerald-100 text-emerald-700"
            : intervention.status === "cancelled"
              ? "bg-red-100 text-red-700"
              : "bg-gray-100 text-gray-700"
    }`}
          >
            {intervention.status?.replace("_", " ")}
          </span>
        </CardContent>
      </Card>
      <div className="grid gap-6 lg:grid-cols-5">
        <Card className="lg:col-span-3 overflow-hidden">
          <CardHeader className="border-b bg-muted/30">
            <div className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" />
              <CardTitle>Site Information</CardTitle>
            </div>
            <CardDescription>
              General information about this site.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6 p-6">
            <div className="space-y-2">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Site name
              </p>
              <h2 className="text-2xl font-bold tracking-tight">{site.name}</h2>
            </div>

            <div className="space-y-2 border-t pt-5">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Title
              </p>
              <h3 className="text-lg font-semibold">{site.title}</h3>
            </div>

            <div className="space-y-2 border-t pt-5">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Description
              </p>
              <p className="whitespace-pre-wrap text-sm leading-7 text-muted-foreground">
                {site.description || "No description provided."}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card className="lg:col-span-2 h-fit">
          <CardHeader className="border-b bg-muted/30">
            <div className="flex items-center gap-2">
              <UserRound className="h-5 w-5 text-primary" />
              <CardTitle>Client Information</CardTitle>
            </div>
            <CardDescription>Site owner details.</CardDescription>
          </CardHeader>

          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <UserRound className="h-6 w-6" />
              </div>

              <div className="min-w-0">
                <h3 className="font-semibold">
                  {client.first_name} {client.last_name}
                </h3>
                <p className="text-xs text-muted-foreground">Site owner</p>
              </div>
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-lg border bg-muted/20 p-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">Email address</p>
                <p className="break-all text-sm font-medium">{client.email}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      {/* action */}
      <Card className="border-primary/20 bg-primary/[0.03]">
        <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <ClipboardList className="h-5 w-5" />
            </div>

            <div>
              <h3 className="font-semibold">Ready to start an intervention?</h3>
              <p className="text-sm text-muted-foreground">
                Create an intervention for this site.
              </p>
            </div>
          </div>
          {activeButton ? (
            <Button
              onClick={async () => {
                const update = await startIntervention(intervention._id, {
                  status: "completed",
                });
                console.log("Update=>", update);
                setIntervention(update.intervention);
                alert(`you started intervetion for ${client.name}`)
              }}
              className="w-full gap-2 sm:w-auto"
            >
              terminate
              <ArrowRight className="h-4 w-4" />
            </Button>
          ) : (
            <Button
              onClick={async () => {
                const update = await startIntervention(intervention._id, {
                  status: "in_progress",
                });
                console.log("Update=>", update);
                setActiveButton(true);
                setIntervention(update.intervention);
              }}
              className="w-full gap-2 sm:w-auto"
            >
              Start Intervention
              <ArrowRight className="h-4 w-4" />
            </Button>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
