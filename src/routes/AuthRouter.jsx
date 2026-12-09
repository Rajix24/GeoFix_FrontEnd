import AuthLayout from "@/layouts/auth"
import LoginPage from "@/pages/login"
import { Routes, Route } from "react-router"


export default function AuthRouter(){
    return (
        <Routes>
            <Route element={<AuthLayout/>}> 
                <Route path="/login" element={<LoginPage/>} />
            </Route>
        </Routes>
    )
}