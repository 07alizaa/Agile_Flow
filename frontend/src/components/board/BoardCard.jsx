import { Trash2, ExternalLink, Star } from 'lucide-react';

import { Link } from 'react-router-dom';

export const BoardCard = ({ board, onDelete, onEdit, isFavorited, onToggleFavorite }) => {

  return (
    <div className="group relative bg-white/90 backdrop-blur-sm p-6 rounded-2xl border-2 border-coral/10 hover:border-coral/30 hover:shadow-xl hover:shadow-coral/10 transition-all duration-300">
      <div className="absolute inset-0 bg-gradient-to-br from-sunset/5 to-coral/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>

      <div className="relative">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <Link to={`/boards/${board.id}`}>
              <h3 className="text-lg font-bold text-slate-900 hover:text-coral transition-colors mb-2 line-clamp-1">
                {board.name}
              </h3>
            </Link>
            <p className="text-sm text-slate-500 line-clamp-2">
              {board.description || 'No description added'}
            </p>
          </div>
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={(e) => {
                e.preventDefault();
                onToggleFavorite(board.id);
              }}
              className={`p-2 rounded-lg transition-all ${isFavorited 
                ? 'text-amber-400 bg-amber-400/10 hover:bg-amber-400/20' 
                : 'text-slate-400 hover:text-amber-400 hover:bg-amber-400/10'}`}
              title={isFavorited ? 'Remove from favorites' : 'Add to favorites'}
            >
              <Star size={16} fill={isFavorited ? 'currentColor' : 'none'} />
            </button>
            <button
              onClick={(e) => {
                e.preventDefault();
                onDelete(board.id);
              }}
              className="p-2 text-slate-400 hover:text-rose hover:bg-rose/10 rounded-lg transition-all"
              title="Delete Board"
            >
              <Trash2 size={16} />
            </button>
          </div>

        </div>

        <div className="flex items-center justify-between pt-4 border-t border-coral/10">
          <div className="flex -space-x-2">
            {[1, 2].map(i => (
              <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-gradient-to-br from-coral to-rose flex items-center justify-center text-xs font-bold text-white shadow-sm">
                {i}
              </div>
            ))}
          </div>

          <Link
            to={`/boards/${board.id}`}
            className="text-xs font-bold text-coral hover:text-rose flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-coral/5 transition-all"
          >
            Open
            <ExternalLink size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
};
