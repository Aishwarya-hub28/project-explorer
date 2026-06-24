import { useEffect } from "react";
import { X, Heart, Layers, Zap, Target, Lightbulb, Wrench } from "lucide-react";
import { cn } from "../utils/cn";
import type { ProjectIdea } from "../data/projects";

interface IdeaModalProps {
  idea: ProjectIdea | null;
  isOpen: boolean;
  onClose: () => void;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
}

const difficultyStyles = {
  Beginner: "bg-emerald-50 text-emerald-700 border-emerald-100",
  Intermediate: "bg-amber-50 text-amber-700 border-amber-100",
  Advanced: "bg-rose-50 text-rose-700 border-rose-100",
};

export function IdeaModal({
  idea,
  isOpen,
  onClose,
  isFavorite,
  onToggleFavorite,
}: IdeaModalProps) {
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !idea) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full bg-slate-100 p-2 text-slate-500 transition-colors hover:bg-slate-200"
          aria-label="Close modal"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="p-8">
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <span
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold",
                difficultyStyles[idea.difficulty]
              )}
            >
              <Zap className="h-3.5 w-3.5" />
              {idea.difficulty}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600">
              <Layers className="h-3.5 w-3.5" />
              {idea.category}
            </span>
          </div>

          <h2 className="mb-4 text-2xl font-bold text-slate-900 sm:text-3xl">
            {idea.title}
          </h2>
          <p className="mb-8 text-base leading-relaxed text-slate-600">
            {idea.description}
          </p>

          <div className="mb-8 grid gap-6 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5">
              <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-900">
                <Wrench className="h-4 w-4 text-indigo-500" />
                Tech Stack
              </div>
              <div className="flex flex-wrap gap-2">
                {idea.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg bg-white px-3 py-1 text-xs font-medium text-slate-700 shadow-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5">
              <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-900">
                <Target className="h-4 w-4 text-indigo-500" />
                Use Cases
              </div>
              <ul className="space-y-1.5">
                {idea.useCases.map((useCase) => (
                  <li
                    key={useCase}
                    className="text-sm text-slate-600 before:mr-2 before:content-['•']"
                  >
                    {useCase}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="mb-3 flex items-center gap-2 text-lg font-semibold text-slate-900">
              <Lightbulb className="h-5 w-5 text-amber-500" />
              Key Features
            </h3>
            <ul className="grid gap-3 sm:grid-cols-2">
              {idea.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-3 rounded-xl border border-slate-100 bg-white p-3 text-sm text-slate-600 shadow-sm"
                >
                  <span className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-indigo-500" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-indigo-100 bg-indigo-50/50 p-5">
            <h3 className="mb-2 text-sm font-semibold text-indigo-900">
              Why This Project Matters
            </h3>
            <p className="text-sm leading-relaxed text-indigo-800">
              {idea.whyItMatters}
            </p>
          </div>

          <div className="mt-8 flex justify-end">
            <button
              onClick={() => onToggleFavorite(idea.id)}
              className={cn(
                "flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-colors",
                isFavorite
                  ? "bg-rose-100 text-rose-700 hover:bg-rose-200"
                  : "bg-slate-900 text-white hover:bg-slate-800"
              )}
            >
              <Heart
                className={cn("h-4 w-4", isFavorite && "fill-current")}
              />
              {isFavorite ? "Saved to Favorites" : "Save for Later"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
