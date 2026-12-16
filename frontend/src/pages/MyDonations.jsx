import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom";
import NavBar from "../components/NavBar";
import Loading from "../components/Loading";
import { MyDonationCardContainer } from "../components/MyDonationCard";
import { getMyFoodDonations } from "../api/food";

export default function MyDonations(){
 
  const navigate = useNavigate();
  const [donations,setDonations] = useState([]);
  const [loading,setLoading] = useState(true);

  useEffect(()=>{
    async function fetch(){
      try {
        const foodDonations = await getMyFoodDonations(localStorage.getItem('token'));
        setDonations(foodDonations);
      } catch (err) {
        if (err.response?.status === 401) {
          navigate("/signin");
          return;
        }
        setDonations([]);
      } finally {
        setLoading(false);
      }

    }
    fetch();
  },[navigate])

  if(loading){
    return <Loading></Loading>
  }
  return <div className="min-h-screen bg-[#f7f8f2]">
    <NavBar />
    <main className="mx-auto max-w-7xl px-6 pb-16 pt-10">
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">Your community contributions</p>
      <h1 className="mt-2 text-4xl font-bold text-slate-900">My food donations</h1>
      <p className="mt-3 text-slate-600">Manage the food you have shared with your community.</p>
      {donations.length ? <MyDonationCardContainer donations={donations} /> : (
        <div className="mt-10 rounded-3xl border border-dashed border-emerald-200 bg-white px-6 py-16 text-center">
          <h2 className="text-xl font-bold text-slate-800">No donations yet</h2>
          <p className="mt-2 text-slate-600">Your shared food will appear here.</p>
          <button className="mt-5 rounded-full bg-emerald-800 px-6 py-3 font-semibold text-white hover:bg-emerald-900" onClick={() => navigate("/create")}>Create a donation</button>
        </div>
      )}
    </main>
  </div>
}