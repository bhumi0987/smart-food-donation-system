import { useState } from 'react';
import { removeFoodDonation } from '../api/food';

export default function MyDonationCard({name,category,id}) {
    const [error,setError] = useState("");
    
    return (
        <article className="overflow-hidden rounded-3xl border border-emerald-100 bg-white shadow-sm">
            <img className="h-48 w-full object-cover" src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=80" alt="Freshly prepared food" />
            <div className="p-5">
                <span className="inline-flex rounded-full bg-lime-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-emerald-800">{category || "Food donation"}</span>
                <h2 className="mt-3 text-2xl font-bold text-slate-900">{name}</h2>
                <div className="mt-6">
                    <button className='w-full rounded-full bg-rose-50 px-5 py-3 text-sm font-semibold text-rose-700 transition hover:bg-rose-100' onClick={async ()=>{
                         try{
                            await removeFoodDonation(id, localStorage.getItem('token'));
                            window.location.reload();
                            
                          }catch(requestError){
                            console.error(requestError);
                            setError("We couldn't remove this donation. Please try again.");
                          }

                    }}>Remove donation</button>
                    {error && <p role="alert" className="mt-3 text-sm text-rose-700">{error}</p>}
                </div>
            </div>
        </article>
    );
}

export function MyDonationCardContainer({ donations }) {
    return (
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {donations.map((card) => (
                    <MyDonationCard key={card._id} name={card.name} category={card.category} id={card._id} />
            ))} 
        </div>
    );
}