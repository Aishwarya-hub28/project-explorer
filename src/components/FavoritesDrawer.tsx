import { Heart, Trash2, X } from "lucide-react";
import type { ProjectIdea } from "../data/projects";

interface FavoritesDrawerProps {
  favorites: ProjectIdea[];
  isOpen: boolean;
  onClose: () => void;
  onToggleFavorite: (id: string) => void;
  onSelect: (idea: ProjectIdea) => void;
  onClear: () => void;
}

export function FavoritesDrawer({
  favorites,
  isOpen,
  onClose,
  onToggleFavorite,
  onSelect,
  onClear,
}: FavoritesDrawerProps) {
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm"
          onClick={onClose}
        />
      )}
      <div
        className={`fixed right-0 top-0 z-50 h-full w-full max-w-md transform bg-white shadow-2xl transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-slate-100 p-6">
            <div className="flex items-center gap-2">
              <Heart className="h-5 w-5 text-rose-500" />
              <h2 className="text-lg font-bold text-slate-900">
                Saved Ideas ({favorites.length})
              </h2>
            </div>
            <button
              onClick={onClose}
              className="rounded-full p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            {favorites.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center text-center text-slate-500">
                <Heart className="mb-3 h-12 w-12 text-slate-200" />
                <p className="text-sm">No saved ideas yet.</p>
                <p className="text-xs">Click the heart icon on any project to save it.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {favorites.map((idea) => (
                  <div
                    key={idea.id}
                    className="group rounded-xl border border-slate-200 p-4 transition-all hover:border-indigo-200 hover:shadow-md"
                  >
                    <div className="mb-2 flex items-start justify-between">
                      <h3
                        onClick={() => {
                          onSelect(idea);
                          onClose();
                        }}
                        className="cursor-pointer font-semibold text-slate-900 hover:text-indigo-600"
                      >
                        {idea.title}
                      </h3>
                      <button
                        onClick={() => onToggleFavorite(idea.id)}
                        className="text-slate-400 hover:text-rose-500"
                        aria-label="Remove from favorites"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="line-clamp-2 text-xs text-slate-500">
                      {idea.description}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {idea.techStack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-600"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {favorites.length > 0 && (
            <div className="border-t border-slate-100 p-6">
              <button
                onClick={onClear}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 py-2.5 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-50"
              >
                <Trash2 className="h-4 w-4" />
                Clear All Saved Ideas
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
