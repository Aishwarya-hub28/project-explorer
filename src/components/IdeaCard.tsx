import { Heart, Layers, Zap } from "lucide-react";
import { cn } from "../utils/cn";
import type { ProjectIdea } from "../data/projects";

interface IdeaCardProps {
  idea: ProjectIdea;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onClick: () => void;
}

const difficultyStyles = {
  Beginner: "bg-emerald-50 text-emerald-700 border-emerald-100",
  Intermediate: "bg-amber-50 text-amber-700 border-amber-100",
  Advanced: "bg-rose-50 text-rose-700 border-rose-100",
};

export function IdeaCard({
  idea,
  isFavorite,
  onToggleFavorite,
  onClick,
}: IdeaCardProps) {
  return (
    <div
      onClick={onClick}
      className="group relative flex cursor-pointer flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg"
    >
      <button
        onClick={(e) => {
          e.stopPropagation();
          onToggleFavorite(idea.id);
        }}
        className={cn(
          "absolute right-4 top-4 rounded-full p-2 transition-colors",
          isFavorite
            ? "bg-rose-50 text-rose-500"
            : "bg-slate-50 text-slate-400 hover:bg-rose-50 hover:text-rose-500"
        )}
        aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
      >
        <Heart
          className={cn("h-5 w-5", isFavorite && "fill-current")}
        />
      </button>

      <div className="mb-4 flex items-start justify-between pr-10">
        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold",
            difficultyStyles[idea.difficulty]
          )}
        >
          <Zap className="h-3.5 w-3.5" />
          {idea.difficulty}
        </span>
      </div>

      <h3 className="mb-2 text-lg font-bold text-slate-900 transition-colors group-hover:text-indigo-600">
        {idea.title}
      </h3>
      <p className="mb-4 line-clamp-2 text-sm leading-relaxed text-slate-600">
        {idea.description}
      </p>

      <div className="mt-auto flex items-center gap-2 text-xs text-slate-500">
        <Layers className="h-4 w-4" />
        <span className="truncate">{idea.category}</span>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {idea.techStack.slice(0, 3).map((tech) => (
          <span
            key={tech}
            className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600"
          >
            {tech}
          </span>
        ))}
        {idea.techStack.length > 3 && (
          <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
            +{idea.techStack.length - 3}
          </span>
        )}
      </div>
    </div>
  );
}
