import { ShareIcon } from "../icons/shareIcon";

interface CardProps {
    title:string,
    link:string,
    type:"youtube" | "x"
}


export function Card({title,link,type}:CardProps){
    return <div>
               <div className="bg-blue-100 rounded-md max-w-60 border-gray-400  py-4 pr-2 pl-2 min-h-44" >
                 <div className="flex justify-between ">
                 <div className="flex  items-center ">
                    <div className="pr-1">
                        <ShareIcon/>
                    </div>
                    <div >
                       {title}
                    </div>
                 </div>

                 <div className="flex py-1 px-8">
                  <div>
                          <ShareIcon/>
                  </div>
                  <div className="px-1.5">
                           <ShareIcon/>
                  </div>
                 </div>
                 </div>
              
                {type === "youtube" &&<iframe className="w-full pt-3" src={link.replace ("watch?v=","embed/").split("&")[0]} title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
                }
                {type === "x" && 
                 <blockquote className="twitter-tweet pt-3">
                 <a href={link.replace ("x.com","twitter.com")}>{link}</a>
                 </blockquote>
                 }
               </div>
             </div>
}