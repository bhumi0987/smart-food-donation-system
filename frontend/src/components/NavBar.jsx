import {useNavigate} from 'react-router-dom'
export default function NavBar() {
    const navigate = useNavigate();

    return <header className="border-b border-emerald-100 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
            <button className="text-2xl font-bold tracking-tight text-emerald-800" onClick={() => navigate("/")}>FoodShare</button>
            <nav className="flex items-center gap-2 sm:gap-4">
                <button className="rounded-full px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-emerald-50 sm:px-4" onClick={() => navigate("/home")}>Browse food</button>
                <button className="rounded-full px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-emerald-50 sm:px-4" onClick={() => navigate("/my-donations")}>My donations</button>
                <button className="rounded-full bg-emerald-800 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-900" onClick={() => navigate("/create")}>Donate</button>
            </nav>
        </div>
    </header>
}