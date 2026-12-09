

import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router";
export default function Home(){
        const navigate = useNavigate();
     return (
        <Button onClick={()=>navigate("auth/login")}>Go to login</Button>
    )
} 