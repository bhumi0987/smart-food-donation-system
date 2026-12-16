import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom"
import Loading from "../components/Loading";
import NavBar from "../components/NavBar";
import { getFoodDonation } from "../api/food";

export default function FoodDetails(){
   
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const id = searchParams.get("id");
    const [food,setFood] = useState({})
    const [loading , setLoading] = useState(true);
    useEffect(()=>{
        const fetch = async()=>{
            try {
                setFood(await getFoodDonation(id, localStorage.getItem('token')));
            } catch (err) {
                if (err.response?.status === 401) {
                    navigate('/signin');
                    return;
                }
                setFood(null);
            } finally {
                setLoading(false);
            }
        }   
        fetch()
    },[id, navigate])
    if(loading){
        return <Loading></Loading>
    }

    if (!food) {
        return <div className="min-h-screen bg-[#f7f8f2]">
            <NavBar />
            <main className="mx-auto max-w-5xl px-6 py-12">
                <h1 className="text-2xl font-bold text-slate-900">Food listing unavailable</h1>
                <button className="mt-4 text-sm font-semibold text-emerald-800 hover:underline" onClick={() => navigate("/home")}>Back to food listings</button>
            </main>
        </div>
    }
    
    return <div className="min-h-screen bg-[#f7f8f2]">
        <NavBar />
        <main className="mx-auto max-w-5xl px-6 py-12">
            <button className="mb-6 text-sm font-semibold text-emerald-800 hover:underline" onClick={() => navigate("/home")}>Back to food listings</button>
            <article className="grid overflow-hidden rounded-3xl border border-emerald-100 bg-white shadow-sm md:grid-cols-2">
                <img className="h-72 w-full object-cover md:h-full" src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1000&q=80" alt="Freshly prepared food" />
                <div className="p-7 sm:p-10">
                    <p className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">Food donation</p>
                    <h1 className="mt-3 text-4xl font-bold text-slate-900">{food.name}</h1>
                    <div className="mt-6 border-t border-slate-100 pt-5">
                        <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">Category</p>
                        <p className="mt-1 text-lg text-slate-800">{food.category || "Not specified"}</p>
                    </div>
                    <div className="mt-5 border-t border-slate-100 pt-5">
                        <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">Shared by</p>
                        <p className="mt-1 text-lg text-slate-800">{food.donor}</p>
                    </div>
                    <p className="mt-8 rounded-2xl bg-emerald-50 p-4 text-sm leading-6 text-emerald-900">Interested in this donation? Contact the donor to arrange a pickup that works for you both.</p>
                </div>
            </article>
        </main>
    </div>
}