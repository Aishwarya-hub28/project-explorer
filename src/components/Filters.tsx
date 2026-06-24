import { categories, difficulties, type Category, type Difficulty } from "../data/projects";
import { cn } from "../utils/cn";
import { SlidersHorizontal } from "lucide-react";

interface FiltersProps {
  selectedCategory: Category;
  onCategoryChange: (category: Category) => void;
  selectedDifficulty: Difficulty | "All";
  onDifficultyChange: (difficulty: Difficulty | "All") => void;
}

export function Filters({
  selectedCategory,
  onCategoryChange,
  selectedDifficulty,
  onDifficultyChange,
}: FiltersProps) {
  return (
    <div className="sticky top-0 z-30 border-b border-slate-200 bg-white/80 px-6 py-4 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0 scrollbar-hide">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => onCategoryChange(category)}
              className={cn(
                "shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-all",
                selectedCategory === category
                  ? "bg-slate-900 text-white shadow-md"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              )}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <SlidersHorizontal className="h-4 w-4" />
            <span>Difficulty:</span>
          </div>
          <select
            value={selectedDifficulty}
            onChange={(e) =>
              onDifficultyChange(e.target.value as Difficulty | "All")
            }
            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/20"
          >
            <option value="All">All Levels</option>
            {difficulties.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
