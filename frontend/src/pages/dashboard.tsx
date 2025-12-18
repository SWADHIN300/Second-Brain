import { useState } from "react"
import { Button } from "../components/button"
import { Card } from "../components/card"
import { CreateContentModal } from "../components/createContentModal"
import { PlusIcon } from "../icons/plusIcon"
import { ShareIcon } from "../icons/shareIcon"
import { SIdeBar } from "../components/sidebar"
import { useContent } from "../hooks/useConotent"
import axios from "axios"
import { BACKEND_URL } from "../config"


function Dashboard() {
   const [open,setOpen] = useState(false);
   const contents = useContent();
  return (
      <div>
        <SIdeBar />
   <div className="ml-48 h-screen bg-gray-200 p-4" >
       <CreateContentModal open={open} onClose={()=>{
         setOpen(false)
        }} />
      <div className="flex justify-end mr-2 gap-3 ">

          <Button onClick={async()=>{
              const response= await axios.post(`${BACKEND_URL}/api/v1/braiin/share`,{
                    share:true
               },{
                headers:{
                  "Authorization":localStorage.getItem("token")
                }
               });
               const shareLink=`http://localhost:3000/api/v1/brain/share/${response.data.hash}`;
                alert(shareLink);
          }} variant="secondary" text="Share Brain" starIcon={<ShareIcon/>}>
          </Button>

      <Button onClick={()=>{
        setOpen(true)}} 
        variant="primary" text="Add Content" starIcon={<PlusIcon/>}>
        </Button>

      </div>
        
        <div className="flex gap-x-3  mt-8">
        {  contents.map(({type,title,link})=><Card type={type} link={link} title={title} />)}
        </div>
   </div>
        </div>
  )
}

export default Dashboard
