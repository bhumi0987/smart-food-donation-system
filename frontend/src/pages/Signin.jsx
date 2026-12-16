import axios from "axios";
import Bottom from "../components/Bottom";
import Button from "../components/Button";
import Heading from "../components/Heading";
import Inputbox from "../components/Inputbox";
import Subheading from "../components/Subheading";
import { useState } from "react";
import { API_BASE_URL } from "../api/config";
import { useNavigate } from "react-router-dom";

export default function Signin(){
    const [username,setUsername] = useState("");
    const [password,setPassword] = useState("");
    const [error,setError] = useState("");
    const navigate = useNavigate();

    const handleSignin =async ()=>{
        setError("");
        try {
            const { data } = await axios.post(`${API_BASE_URL}/user/signin`,
                {
                    username:username,
                    password:password
                }
            );
            localStorage.setItem("token", "bearer " + data.token);
            navigate("/");
        } catch (err) {
            setError(err.response?.data?.error || "Unable to sign in. Please check your credentials.");
        }
    }

    
    return <div className="min-h-screen bg-[#f7f8f2] flex justify-center px-5">
    <div className="flex flex-col justify-center"> 
        <div className="rounded-3xl border border-emerald-100 bg-white w-full max-w-md text-center p-7 h-max shadow-sm sm:px-10">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">FoodShare</p>
            <Heading label = {"Sign in"}></Heading>
            <Subheading label= {"Sign in to find and share food in your community."}></Subheading>
            <Inputbox label ={"Email or name"} placeholder={"you@example.com"} set ={setUsername}></Inputbox>
            <Inputbox label ={"Password"} placeholder={"Enter your password"} set={setPassword} type="password"></Inputbox>
            {error && <p role="alert" className="mt-3 text-sm text-rose-700">{error}</p>}
            <div className="pt-4">
                <Button label={"Sign in"} onPress={handleSignin}></Button>
            </div>
            <Bottom label ={"Dont have an account?"} buttonText={"Signup"} to={'/signup'}></Bottom>

        </div>

    </div>
    

</div>
};