import { Outlet, useNavigate } from "react-router";
import { useEffect } from "react";
import Cookies from "js-cookie";

//need to be implemented
// need useContext to better implementation


const ROLE_HOME = {
    Client: "/client",
    Technicien: "/technicien",
};


function getUser() {
    try {
        const raw = Cookies.get("user");
        if (!raw) return null;
        return JSON.parse(raw);
    } catch (error) {
        console.log(error);
        return null;
    }
}

export default function AuthLayout() {
    const navigate = useNavigate();
    const user = getUser();
    // console.log("AuthLayout rendered");
    useEffect(() => {
        if (user !== null) {
            console.log("Navigating to:", ROLE_HOME[user.role]);
            navigate(ROLE_HOME[user.role]);
        }
    }, []);

    return <Outlet />;
}
