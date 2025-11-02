import type { ReactElement } from "react"

interface ButtonProps{
     variant :"primary" | "secondary",
     text:string,
     starIcon?:ReactElement
     onClick?:()=>void;
     fullWidth?:boolean
}

const variantClass ={
    "primary":"bg-violet-950 text-white",
    "secondary":"bg-violet-200 hover:bg-violet-300 text-violet-950"
}

const defaultClass="px-3 py-2 my-1  rounded-md font-light flex items-center hover-pointer"

export function Button ({variant,text,starIcon,onClick,fullWidth}:ButtonProps){
     return <button onClick={onClick} className={variantClass[variant] + " " + defaultClass + " " + "cursor-pointer" + " " + `${fullWidth ? " w-full flex items-center justify-center text-xl text-bold " : ""}` }>
         {starIcon}
         {text}
     </button>
}