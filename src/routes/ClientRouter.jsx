import ClientHome from "@/pages/Client/ClientHome";
import { Routes, Route } from "react-router";
import ClientLayout from "@/layouts/ClientLayout"
import Sites from "@/pages/Client/Sites";
import CreateSite from "@/pages/Client/CreateSite";
import EditSite from "@/pages/Client/EditSite"
import NotFound from "@/pages/NotFound";
import ShowSite from "@/pages/Client/showSite";
import SiteIntervention from "@/pages/Client/SiteIntervention"
import ClientSowIntervention from "@/pages/Client/ClientSowIntervention";




export default function ClientRouter(){

    return(
        <Routes>
            <Route element={<ClientLayout/>} >
                <Route index element={ <ClientHome/>} />
                <Route path="sites" element={ <Sites/>} />
                <Route path="create_site" element={ <CreateSite/>} />
                <Route path="edit_site/:id" element={ <EditSite/>} />
                <Route path="show_site/:id" element={ <ShowSite/>} />
                <Route path="interventions/" element={ <SiteIntervention/>} />
                <Route path="show_intervention/:id" element={ <ClientSowIntervention/>} />
                <Route path="*" element={<NotFound/>} />
            </Route>
            
        </Routes>
    )
}
