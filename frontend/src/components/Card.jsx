import { useNavigate } from 'react-router-dom';
import Button from './Button';

export default function Card({name,category,id}) {
    const navigate = useNavigate();
    
    
    return (
        <article className="h-full overflow-hidden rounded-3xl border border-emerald-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <img className="h-52 w-full object-cover" src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=80" alt="Freshly prepared food" />
            <div className="p-5">
                <span className="inline-flex rounded-full bg-lime-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-emerald-800">{category || "Food donation"}</span>
                <h2 className="mt-3 text-2xl font-bold text-slate-900">{name}</h2>
                <div className="mt-6">
                    <Button label={"View donation"} onPress={() =>navigate("/info?id="+id)}></Button>
                </div>
            </div>
        </article>
    );
}

export function CardContainer({ foodListings }) {
    return (
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {foodListings.map((card) => (
                <Card key={card._id} name={card.name} category={card.category} id={card._id} />
            ))}
        </div>
    );
}