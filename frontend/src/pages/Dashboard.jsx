import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

export default function Dashboard() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem('token');
    navigate('/signin');
  }

  useEffect(() => {
    if (localStorage.getItem('token') === null) {
      navigate('/signup');
    }
  }, [navigate]);

  return <div className="min-h-screen bg-[#f7f8f2] text-slate-900">
    <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
      <button className="text-2xl font-bold tracking-tight text-emerald-800" onClick={() => navigate("/")}>FoodShare</button>
      <nav className="flex items-center gap-3">
        <button className="rounded-full px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-emerald-50" onClick={() => navigate("/my-donations")}>My donations</button>
        <button className="rounded-full px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-emerald-50" onClick={logout}>Log out</button>
      </nav>
    </header>

    <main>
      <section className="relative mx-auto flex min-h-[36rem] max-w-7xl items-center overflow-hidden rounded-[2rem] bg-emerald-950 px-7 py-16 text-white md:px-16">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "linear-gradient(90deg, rgba(6,45,34,0.98), rgba(6,45,34,0.76), rgba(6,45,34,0.18)), url('https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=1800&q=85')" }}
        />
        <div className="relative max-w-2xl">
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.24em] text-emerald-200">Good food. Shared locally.</p>
          <h1 className="text-5xl font-bold leading-tight md:text-7xl">A little extra can make a big difference.</h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-emerald-50/85">Help good food reach people who need it. Share a donation or find fresh food available in your community.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <button className="rounded-full bg-lime-300 px-7 py-3.5 font-bold text-emerald-950 transition hover:bg-lime-200" onClick={() => navigate("/create")}>Donate food</button>
            <button className="rounded-full border border-white/50 px-7 py-3.5 font-bold text-white transition hover:bg-white/10" onClick={() => navigate("/home")}>Find food</button>
          </div>
          <p className="mt-8 text-sm text-emerald-100/75">Share more. Waste less. Support your neighbors.</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">Simple to get started</p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">Food is better when it brings us together.</h2>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[
            ["01", "List your extra food", "Share what you have available and add a short description."],
            ["02", "Discover local donations", "Browse food listings and find something that works for you."],
            ["03", "Arrange a pickup", "Connect with the donor and coordinate a convenient handoff."],
          ].map(([number, title, description]) => (
            <article key={number} className="rounded-3xl border border-emerald-100 bg-white p-7 shadow-sm">
              <span className="text-sm font-bold text-emerald-700">{number}</span>
              <h3 className="mt-5 text-xl font-bold">{title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{description}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
    <footer className="border-t border-emerald-100 px-6 py-6 text-center text-sm text-slate-500">FoodShare · Sharing food, caring for our community</footer>
    </div>
}


