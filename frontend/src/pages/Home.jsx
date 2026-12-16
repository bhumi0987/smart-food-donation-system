import { useEffect, useState } from "react"
import { CardContainer } from "../components/Card";
import NavBar from "../components/NavBar";
import { useNavigate } from "react-router-dom";
import Loading from "../components/Loading";
import { getAvailableFood } from "../api/food";

export default function Home(){
 
  const [filter,setFilter] = useState("");
  const navigate = useNavigate();
  const [foodListings,setFoodListings] = useState([]);
  const [loading ,setLoading]= useState(true);

  useEffect(()=>{
    async function fetch(){
      
      try{
        const listings = await getAvailableFood(filter, localStorage.getItem('token'));
        setLoading(false);
        setFoodListings(listings);
      }catch(e){
        navigate("/signup");
      }
      
    }
    fetch();
  },[filter,navigate])

  if(loading){
    return <Loading></Loading>
  }

  return <div className="min-h-screen bg-[#f7f8f2]">
    <NavBar />
    <main className="mx-auto max-w-7xl px-6 pb-16 pt-10">
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">Available food</p>
      <div className="mt-2 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <h1 className="text-4xl font-bold text-slate-900 md:text-5xl">Find good food to share.</h1>
          <p className="mt-3 text-slate-600">Explore available food donations from your community.</p>
        </div>
        <input type="search" value={filter} placeholder="Search food or category..."
          className="w-full rounded-full border border-emerald-200 bg-white px-5 py-3 text-slate-800 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 md:max-w-sm"
          onChange={(e) => setFilter(e.target.value)} />
      </div>
      {foodListings.length ? <CardContainer foodListings={foodListings} /> : (
        <div className="mt-12 rounded-3xl border border-dashed border-emerald-200 bg-white px-6 py-16 text-center">
          <h2 className="text-xl font-bold text-slate-800">No food listings found</h2>
          <p className="mt-2 text-slate-600">Try another search, or check back soon for new donations.</p>
        </div>
      )}
    </main>
  </div>
}