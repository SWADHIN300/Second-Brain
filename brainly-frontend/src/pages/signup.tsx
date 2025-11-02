import { useRef } from "react";
import { Button } from "../components/button";
import { Input } from "../components/input";
import axios from "axios";
import { BACKEND_URL } from "../config";
import { useNavigate } from "react-router-dom";


export function Signup(){
      const usernameRef=useRef<HTMLInputElement>(null);
      const passwordRef=useRef<HTMLInputElement>(null);
      const navigate = useNavigate();

      async function signup(){
        const username = usernameRef.current?.value;
        const password = passwordRef.current?.value;
        await axios.post(BACKEND_URL  + "/api/v1/signup",{
            username,
            password
        });
        alert("You are Signup");
        navigate('/signin');
      }

    return <div className="flex justify-center items-center h-screen w-screen bg-gray-400">
        <div className="bg-white min-h-52 rounded pt-4 p-4">
            <Input reference={usernameRef} placeholder="username" />
            <Input reference={passwordRef} placeholder="password"/>
              <div className="flex justify-center pt-2 pr-1 pl-1 rounded-3xl">
            <Button variant="primary" text="Signup" fullWidth={true} onClick={signup}/>
              </div>
        </div>
    </div>
}