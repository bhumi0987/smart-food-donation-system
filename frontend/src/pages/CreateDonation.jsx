import { useState } from "react";
import Button from "../components/Button";
import Heading from "../components/Heading";
import Inputbox from "../components/Inputbox";
import Subheading from "../components/Subheading";
import { useNavigate } from "react-router-dom";
import Success from "../components/Success";
import { createFoodDonation } from "../api/food";



export default function CreateDonation(){
   
    const [name,setName] = useState("");
    const [category,setCategory] = useState("");
    const [error,setError] = useState("");
    const navigate = useNavigate();

    const [clicked,setClicked]=useState(false);

    if(clicked){
        return <Success></Success>
    }

    return <div className="min-h-screen bg-[#f7f8f2]">
        <div className="mx-auto max-w-7xl px-6 py-5">
            <button className="text-2xl font-bold text-emerald-800" onClick={() => navigate("/")}>FoodShare</button>
        </div>
        <main className="mx-auto max-w-2xl px-5 pb-16 pt-8">
            <div className="rounded-3xl border border-emerald-100 bg-white p-7 shadow-sm sm:p-10">
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">Share with your community</p>
                <Heading label={"Create a food donation"}></Heading>
                <Subheading label={"Tell your neighbors what food you have available to share."}></Subheading>
                <div className="space-y-4">
                    <Inputbox label={"Food name"} placeholder={"Fresh vegetables"} set={setName}></Inputbox>
                    <Inputbox label={"Category"} placeholder={"Produce, pantry, prepared food..."} set={setCategory}></Inputbox>
                </div>
                <div className="mt-7 flex flex-col items-center">
                    <Button label={"Publish donation"} onPress={async () => {
                        try {
                            await createFoodDonation({ name, category }, localStorage.getItem('token'));
                            setClicked(true);
                        } catch (requestError) {
                            console.error(requestError);
                            setError(requestError.response?.data?.error || "We couldn't publish your donation. Please try again.");
                        }
                    }}></Button>
                    {error && <p role="alert" className="mt-3 text-sm text-rose-700">{error}</p>}
                </div>
            </div>
        </main>
    </div>
};
