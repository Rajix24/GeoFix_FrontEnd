import TechnicienLayout from "@/layouts/TechnicienLayout";
import TechnicienSites from "@/pages/Technicien/techniciaSites";
import TechnicienHome from "@/pages/Technicien/TechnicienHome";
import TechnicienInterventions from "@/pages/Technicien/TechnicienInterventions";
import TechnicienShow from "@/pages/Technicien/technicienShow";
import TechnicienShowIntervention from "@/pages/Technicien/technicienShowIntervention";
import { Routes, Route } from "react-router";

export default function TechnicienRoute() {
  return (
    <Routes>
      <Route element={<TechnicienLayout />}>
        <Route index element={<TechnicienHome />} />
        <Route path="/sites" element={<TechnicienSites/>} />
        <Route path="/interventions" element={<TechnicienInterventions/>} />
        <Route path="/show_site/:id" element={<TechnicienShow/>} />
        <Route path="/show_intervention/:id" element={<TechnicienShowIntervention/>} />
      </Route>
    </Routes>
  );
}


