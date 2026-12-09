import {Routes, Route} from "react-router"
import AuthRouter from "@/routes/AuthRouter"
import NotFound from "@/pages/NotFound"
import Home from "@/pages/Home"
import ClientRouter from "@/routes/ClientRouter"
import TechnicienRoute from "./routes/TechnicienRoute"
import "./App.css"

export default function App() {
  return(
    <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="auth/*" element={<AuthRouter/>} />
      <Route path="client/*" element={<ClientRouter/>}/>
      <Route path="technicien/*" element={<TechnicienRoute/>}/>
      <Route path="*" element={<NotFound/>} />
    </Routes>
  )
}
