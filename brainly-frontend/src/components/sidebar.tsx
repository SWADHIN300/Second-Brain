import { Logo } from "../icons/logo";
import { X } from "../icons/x";
import { Youtube } from "../icons/youtube";
import { SidebarComponent } from "./sidebarIndex";

export function SIdeBar(){
    return <div className="h-screen w-48 border-r bg-white absolute top-0 left-0 z-0">
          <div className="pt-1 pl-4 " >
            <div className="flex text-3xl py-8 pt-1 text-bold text-slate-500 rounded items-center cursor-pointer">
               <Logo/> Brain
            </div>
      <SidebarComponent icon={<X/>} text="tweets"/>
      <SidebarComponent icon={<Youtube/>} text="Videos"/>
          </div>
    </div>
}