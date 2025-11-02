import type { ReactElement } from "react"


export function SidebarComponent({text,icon}:{
    text:string,
    icon:ReactElement
}){
     return <div className="flex py-2 gap-x-3 cursor-pointer hover:bg-gray-400 max-w-40 pr-2 transition-all duration-150 ">
        {icon} {text}
     </div>
}