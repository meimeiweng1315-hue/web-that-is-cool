import { motion } from "motion/react";
import { X, Maximize2, RotateCcw, ExternalLink } from "lucide-react";
import { useState } from "react";

export default function GamePlayer({ game, onClose }) {
  const [key, setKey] = useState(0);

  const reloadGame = () => {
    setKey(prev => prev + 1);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex flex-col bg-black"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-bottom border-zinc-800 bg-zinc-900/50 backdrop-blur-md">
        <div className="flex items-center gap-4">
          <button
            onClick={onClose}
            className="p-2 hover:bg-zinc-800 rounded-full text-zinc-400 hover:text-white transition-colors"
          >
            <X size={24} />
          </button>
          <div>
            <h2 className="font-bold text-zinc-100">{game.title}</h2>
            <p className="text-xs text-zinc-500">{game.category}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={reloadGame}
            className="p-2 hover:bg-zinc-800 rounded-lg text-zinc-400 hover:text-white transition-all flex items-center gap-2 text-sm"
            title="Reload Game"
          >
            <RotateCcw size={18} />
            <span className="hidden sm:inline">Reload</span>
          </button>
          <a
            href={game.url}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 hover:bg-zinc-800 rounded-lg text-zinc-400 hover:text-white transition-all flex items-center gap-2 text-sm"
            title="Open in New Tab"
          >
            <ExternalLink size={18} />
            <span className="hidden sm:inline">External</span>
          </a>
          <button
            onClick={() => document.documentElement.requestFullscreen()}
            className="p-2 hover:bg-zinc-800 rounded-lg text-zinc-400 hover:text-white transition-all"
            title="Fullscreen"
          >
            <Maximize2 size={18} />
          </button>
        </div>
      </div>

      {/* Game Container */}
      <div className="flex-1 relative bg-zinc-950">
        <iframe
          key={key}
          src={game.url}
          className="w-full h-full border-none"
          allow="autoplay; fullscreen; keyboard"
          title={game.title}
        />
      </div>

      {/* Footer Info */}
      <div className="px-6 py-3 bg-zinc-900/50 border-t border-zinc-800 flex items-center justify-between">
        <p className="text-xs text-zinc-500 italic">
          Playing {game.title} - {game.description}
        </p>
        <div className="flex gap-4">
           {/* Add more info or controls here if needed */}
        </div>
      </div>
    </motion.div>
  );
}
