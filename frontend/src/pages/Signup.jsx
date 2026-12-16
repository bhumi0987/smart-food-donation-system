import { useState } from "react";
import Bottom from "../components/Bottom";
import Button from "../components/Button";
import Heading from "../components/Heading";
import Inputbox from "../components/Inputbox";
import Subheading from "../components/Subheading";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../api/config";



export default function Signup(){

    const [name,setName] = useState("");
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");
    const [error,setError] = useState("");
    const navigate = useNavigate();
   
    return <div className="min-h-screen bg-[#f7f8f2] flex justify-center px-5">
        <div className="flex flex-col justify-center"> 
            <div className="rounded-3xl border border-emerald-100 bg-white w-full max-w-md text-center p-7 h-max shadow-sm sm:px-10">
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">FoodShare</p>
                <Heading label = {"Join FoodShare"}></Heading>
                <Subheading label= {"Create an account to share food and support your community."}></Subheading>
                <Inputbox label ={"Name"} placeholder={"rajat gupta"} set={setName}></Inputbox>
                <Inputbox label ={"Email"} placeholder={"rajat@gmail.com"} set={setEmail}></Inputbox>
                <Inputbox label ={"Password"} placeholder={"Create a password"} set={setPassword} type="password"></Inputbox>
                {error && <p role="alert" className="mt-3 text-sm text-rose-700">{error}</p>}
                <div className="pt-4">
                    <Button label={"Sign up"} onPress={ async ()=>{
                        setError("");
                        try {
                            const res =await axios.post(`${API_BASE_URL}/user/signup`,
                            {
                                name:name,
                                email:email,
                                password:password
                            })
                            localStorage.setItem("token", "bearer "+res.data.token);
                            navigate("/");
                        } catch (err) {
                            setError(err.response?.data?.error || "Unable to create account. Please try again.");
                        }
                    }}></Button>
                </div>
                <Bottom label ={"Already have an account?"} buttonText={"Signin"} to={'/signin'}></Bottom>
            </div>

        </div>

    </div>
};
