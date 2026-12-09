import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";
import { CalendarDays, MapPin } from "lucide-react";
export default function TechnicienInterventions() {
  const obj = {
    name: "name of the site",
    title: "title of site ",
    status: "status of intervention",
    date: "2027-09-08",
  };
  return (
    <div className="flex flex-col gap-4">
      <Card className="w-full  overflow-hidden transition-shadow hover:shadow-md">
        <CardHeader className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Site</span>

            <Badge variant={obj.status === "active" ? "default" : "secondary"}>
              {obj.status}
            </Badge>
          </div>

          <CardTitle className="text-xl">{obj.name}</CardTitle>

          <CardDescription className="text-sm">{obj.title}</CardDescription>
        </CardHeader>

        <CardContent>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <CalendarDays className="size-4" />
            <span>{obj.date}</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
