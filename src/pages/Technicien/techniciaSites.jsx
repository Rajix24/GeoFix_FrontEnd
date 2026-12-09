import {getAllSites} from "@/apis/Site.api"
import { useEffect, useState } from "react"
import DaynamicTable from "@/components/table"
import { useNavigate } from "react-router"

export default function TechnicienSites(){
    const navigate = useNavigate()
    const [sites, setSites] = useState([])
    useEffect(()=>{
        const getSites = async()=>{
            const data =  await getAllSites()
            console.log(data)
            setSites(data)
        }
        getSites()
    }, [])

    const TableData = {
        data: sites,
        columns: ["name", "description", "title", "status", "createdAt"],
        actions: [
          {
            name: "Vue",
            action: (site) => {
              navigate(`/technicien/show_site/${site._id}`);
            },
          },
        ],
      };

    console.log(sites)
    return (
       <div>
        <DaynamicTable obj={TableData}/>
       </div>
    )
}