import { useNavigate } from "react-router-dom";
import Button from "./Button";

export default function (){
    const navigate = useNavigate();
    return <div className="min-h-screen w-full bg-[#f7f8f2] flex justify-center items-center px-5">
        <div className="w-full max-w-lg rounded-3xl border border-emerald-100 bg-white px-7 py-10 text-slate-900 shadow-sm" >
            <div className="w-full h-[10rem] flex justify-center items-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-4xl font-bold text-emerald-800" aria-hidden="true">✓</div>
            </div>

            <div className=" h-[10rem] pt-9">
                <h1 className="text-4xl font-semibold text-center">Donation shared!</h1>
                <div className="flex justify-center pt-3">
                    <div className="w-full max-w-[28rem]">
                        <Button label={"Back to FoodShare"} onPress={()=>navigate("/")}></Button>
                    </div>

                </div>
                
            </div>
            
        </div>
    </div>
}   