import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, Gamepad2, Trophy, Ghost, Zap, LayoutGrid } from "lucide-react";
import gamesData from "./data/games.json";
import GameCard from "./components/GameCard";
import GamePlayer from "./components/GamePlayer";

const games = gamesData;
const categories = ["All", ...Array.from(new Set(games.map(g => g.category)))];

export default function App() {
  const [selectedGame, setSelectedGame] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredGames = useMemo(() => {
    return games.filter(game => {
      const matchesSearch = game.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          game.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = activeCategory === "All" || game.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-emerald-500/30">
      {/* Navigation */}
      <nav className="sticky top-0 z-40 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="bg-emerald-500 p-1.5 rounded-lg">
                <Gamepad2 className="text-black" size={24} />
              </div>
              <span className="text-xl font-black tracking-tighter uppercase italic">
                Unblocked<span className="text-emerald-500">Hub</span>
              </span>
            </div>

            <div className="hidden md:flex items-center gap-8">
              <a href="#" className="text-sm font-medium text-zinc-400 hover:text-emerald-400 transition-colors">Home</a>
              <a href="#" className="text-sm font-medium text-zinc-400 hover:text-emerald-400 transition-colors">Popular</a>
              <a href="#" className="text-sm font-medium text-zinc-400 hover:text-emerald-400 transition-colors">New</a>
            </div>

            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 group-focus-within:text-emerald-500 transition-colors" size={18} />
              <input
                type="text"
                placeholder="Search games..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-zinc-900 border border-zinc-800 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 w-48 sm:w-64 transition-all"
              />
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <section className="mb-12">
          <div className="relative overflow-hidden rounded-3xl bg-zinc-900 border border-zinc-800 p-8 sm:p-12">
            <div className="relative z-10 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-xs font-bold uppercase tracking-wider mb-6">
                <Zap size={14} />
                Instant Play
              </div>
              <h1 className="text-4xl sm:text-6xl font-black tracking-tight mb-6 leading-tight">
                Your Ultimate <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">Gaming Portal</span>
              </h1>
              <p className="text-zinc-400 text-lg mb-8 leading-relaxed">
                Play the best unblocked games directly in your browser. No downloads, no blocks, just pure fun.
              </p>
              <div className="flex flex-wrap gap-4">
                <button 
                  onClick={() => {
                    const randomGame = games[Math.floor(Math.random() * games.length)];
                    setSelectedGame(randomGame);
                  }}
                  className="px-8 py-3 bg-emerald-500 hover:bg-emerald-400 text-black font-bold rounded-xl transition-all shadow-lg shadow-emerald-500/20"
                >
                  Play Random
                </button>
                <button className="px-8 py-3 bg-zinc-800 hover:bg-zinc-700 text-white font-bold rounded-xl transition-all">
                  Browse All
                </button>
              </div>
            </div>
            
            {/* Abstract Background Elements */}
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-96 h-96 bg-emerald-500/10 blur-[100px] rounded-full" />
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-64 h-64 bg-cyan-500/10 blur-[80px] rounded-full" />
          </div>
        </section>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-8">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 no-scrollbar">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
                  activeCategory === category
                    ? "bg-emerald-500 text-black"
                    : "bg-zinc-900 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
          
          <div className="flex items-center gap-4 text-zinc-500 text-sm font-medium">
            <LayoutGrid size={18} />
            <span>{filteredGames.length} Games Found</span>
          </div>
        </div>

        {/* Games Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredGames.map(game => (
              <GameCard
                key={game.id}
                game={game}
                onClick={setSelectedGame}
              />
            ))}
          </AnimatePresence>
        </div>

        {filteredGames.length === 0 && (
          <div className="text-center py-20">
            <Ghost className="mx-auto text-zinc-800 mb-4" size={64} />
            <h3 className="text-xl font-bold text-zinc-400">No games found</h3>
            <p className="text-zinc-600">Try adjusting your search or category</p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-900 bg-zinc-950 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="bg-zinc-800 p-1.5 rounded-lg">
                <Gamepad2 className="text-zinc-400" size={20} />
              </div>
              <span className="text-lg font-black tracking-tighter uppercase italic text-zinc-400">
                Unblocked<span className="text-zinc-600">Hub</span>
              </span>
            </div>
            
            <div className="flex gap-8 text-sm text-zinc-500 font-medium">
              <a href="#" className="hover:text-emerald-400 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-emerald-400 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-emerald-400 transition-colors">Contact</a>
            </div>

            <p className="text-sm text-zinc-600">
              © 2026 UnblockedHub. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Game Player Overlay */}
      <AnimatePresence>
        {selectedGame && (
          <GamePlayer
            game={selectedGame}
            onClose={() => setSelectedGame(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
