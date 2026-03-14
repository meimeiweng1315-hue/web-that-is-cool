import { motion } from "motion/react";
import { Play } from "lucide-react";

export default function GameCard({ game, onClick }) {
  return (
    <motion.div
      layoutId={game.id}
      onClick={() => onClick(game)}
      className="group relative overflow-hidden rounded-2xl bg-zinc-900 border border-zinc-800 cursor-pointer hover:border-emerald-500/50 transition-colors"
      whileHover={{ y: -5 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="aspect-video w-full overflow-hidden">
        <img
          src={game.thumbnail}
          alt={game.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
      </div>
      
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
        <div className="rounded-full bg-emerald-500 p-4 text-black shadow-lg shadow-emerald-500/20">
          <Play size={24} fill="currentColor" />
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-center justify-between mb-1">
          <h3 className="font-bold text-zinc-100 group-hover:text-emerald-400 transition-colors">
            {game.title}
          </h3>
          <span className="text-[10px] uppercase tracking-wider font-bold text-zinc-500 bg-zinc-800 px-2 py-0.5 rounded">
            {game.category}
          </span>
        </div>
        <p className="text-sm text-zinc-400 line-clamp-1">
          {game.description}
        </p>
      </div>
    </motion.div>
  );
}
