import { Search, Sparkles } from "lucide-react";

interface HeroProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  totalIdeas: number;
}

export function Hero({ searchQuery, onSearchChange, totalIdeas }: HeroProps) {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 px-6 py-16 text-white sm:py-20 lg:px-8">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-indigo-500 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-violet-500 blur-3xl" />
      </div>
      <div className="relative mx-auto max-w-4xl text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-1.5 text-sm font-medium backdrop-blur-sm">
          <Sparkles className="h-4 w-4 text-amber-300" />
          <span>{totalIdeas}+ curated project ideas</span>
        </div>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          Find Your Perfect{" "}
          <span className="bg-gradient-to-r from-indigo-300 to-violet-300 bg-clip-text text-transparent">
            Project Ideas
          </span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-300">
          Browse hand-picked project ideas across AI, Web, Mobile, IoT,
          Blockchain, Cybersecurity, and more. Filter by domain and difficulty,
          then save your favorites.
        </p>
        <div className="mx-auto mt-10 max-w-xl">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search projects, tech stack, or keywords..."
              className="w-full rounded-2xl border border-white/10 bg-white/10 py-4 pl-12 pr-4 text-white placeholder-slate-400 backdrop-blur-sm transition-all focus:border-indigo-400 focus:bg-white/15 focus:outline-none focus:ring-2 focus:ring-indigo-400/30"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
