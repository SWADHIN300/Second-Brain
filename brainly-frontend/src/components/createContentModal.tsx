import { useRef, useState } from "react";
import { Cancel } from "../icons/cancel";
import { Button } from "./button";
import { Input } from "./input";
import axios from "axios";
import { BACKEND_URL } from "../config";

enum ContentType {
  youtube = "youtube",
  twitter = "twitter"
}


export function CreateContentModal({open,onClose}){
    const titleRef=useRef<HTMLInputElement>(null);
    const linkRef=useRef<HTMLInputElement>(null); 
    const [type,setType]=useState(ContentType.youtube)
 
     async function addContent(){
         const title=titleRef.current?.value;
         const link=linkRef.current?.value;

         await axios.post(`${BACKEND_URL}/api/v1/content`,{
            title,
            link,
            type
         },{
            headers:{
                "Authorization":localStorage.getItem("token")
            }
         })
         onClose();

    }

      return <div>
          { open && <div className="w-screen h-screen top-0 fixed bg-black inset-0 opacity-90 flex justify-center z-50">
          <div className="flex flex-col justify-center">
           <span className="bg-white bg-opacity-100 p-4 rounded-md">
             <div className="flex justify-end top-0 cursor-pointer" onClick={onClose}>
                   <Cancel />
               </div>
                <div>
                    <Input reference={titleRef} placeholder="Title" />
                    <Input reference={linkRef} placeholder="Link" />
                </div>
                  <div className="flex gap-4 pl-6">
                     <Button text="Youtube" variant={type === ContentType.youtube ? "primary" : "secondary"} onClick={()=> {
                        setType(ContentType.youtube)
                        }} />
                     <Button text="twitter" variant={type === ContentType.twitter ? "primary" : "secondary"} onClick={()=>{
                          setType(ContentType.twitter)
                     }} />
                  </div>
                <div className="flex justify-center flex-wrap">
                    <Button onClick={addContent} variant="primary" text="Submit" />
                </div>
           </span>
          </div>
          </div>

          }
      </div>
}

