import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-zinc-900 to-black font-sans text-white p-6">
      <main className="flex w-full max-w-4xl flex-col items-center justify-center gap-12 text-center relative z-10">
        
        {/* Decorative blur effect */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-600/30 blur-[128px] rounded-full pointer-events-none -z-10" />

        <div className="space-y-4">
          <div className="inline-flex items-center rounded-full border border-zinc-700 bg-zinc-800/50 px-3 py-1 text-sm text-zinc-300 backdrop-blur-sm mb-6">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 mr-2 animate-pulse"></span>
            System Online
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-indigo-200 to-indigo-400">
            HelloTV Management System
          </h1>
          
          <p className="max-w-2xl mx-auto text-lg md:text-xl leading-relaxed text-zinc-400 font-light">
            De ultieme setup is geladen. Klaar voor gebruik met Supabase integratie en Vercel deployment.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-lg mt-8">
          <Link
            href="https://supabase.com/dashboard"
            className="group flex h-14 w-full items-center justify-center gap-3 rounded-xl bg-emerald-600/10 border border-emerald-500/20 px-6 text-emerald-400 transition-all hover:bg-emerald-600/20 hover:border-emerald-500/40 hover:-translate-y-1"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="font-semibold">Supabase Dashboard</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:translate-x-1"><path d="m9 18 6-6-6-6"/></svg>
          </Link>
          <Link
            href="https://vercel.com/new"
            className="group flex h-14 w-full items-center justify-center gap-3 rounded-xl bg-white text-black px-6 transition-all hover:bg-zinc-200 hover:-translate-y-1"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg width="20" height="20" viewBox="0 0 1155 1000" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M577.344 0L1154.69 1000H0L577.344 0Z"/></svg>
            <span className="font-semibold">Deploy to Vercel</span>
          </Link>
        </div>

        <div className="flex flex-wrap justify-center gap-6 mt-12 text-sm font-medium text-zinc-500">
          <span className="flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="m9 12 2 2 4-4"/></svg>
            Next.js 15
          </span>
          <span className="flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="m9 12 2 2 4-4"/></svg>
            Tailwind CSS
          </span>
          <span className="flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="m9 12 2 2 4-4"/></svg>
            Supabase SSR
          </span>
        </div>
      </main>
    </div>
  );
}
