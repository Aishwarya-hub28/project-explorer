import { useMemo, useState } from "react";
import { Heart, Loader2 } from "lucide-react";
import { Hero } from "./components/Hero";
import { Filters } from "./components/Filters";
import { IdeaCard } from "./components/IdeaCard";
import { IdeaModal } from "./components/IdeaModal";
import { FavoritesDrawer } from "./components/FavoritesDrawer";
import { Footer } from "./components/Footer";
import { useFavorites } from "./hooks/useFavorites";
import { projectIdeas, type Category, type Difficulty, type ProjectIdea } from "./data/projects";

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<Category>("All");
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty | "All">("All");
  const [selectedIdea, setSelectedIdea] = useState<ProjectIdea | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const { favorites, toggleFavorite, isFavorite, clearFavorites, isLoaded } =
    useFavorites();

  const filteredIdeas = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    return projectIdeas.filter((idea) => {
      const matchesCategory =
        selectedCategory === "All" || idea.category === selectedCategory;
      const matchesDifficulty =
        selectedDifficulty === "All" || idea.difficulty === selectedDifficulty;
      const matchesSearch =
        !query ||
        idea.title.toLowerCase().includes(query) ||
        idea.description.toLowerCase().includes(query) ||
        idea.techStack.some((t) => t.toLowerCase().includes(query)) ||
        idea.category.toLowerCase().includes(query);
      return matchesCategory && matchesDifficulty && matchesSearch;
    });
  }, [searchQuery, selectedCategory, selectedDifficulty]);

  const favoriteIdeas = useMemo(
    () => projectIdeas.filter((idea) => favorites.includes(idea.id)),
    [favorites]
  );

  if (!isLoaded) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <Loader2 className="h-10 w-10 animate-spin text-indigo-600" />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Hero
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        totalIdeas={projectIdeas.length}
      />

      <Filters
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        selectedDifficulty={selectedDifficulty}
        onDifficultyChange={setSelectedDifficulty}
      />

      <main className="flex-1 px-6 py-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6 flex items-center justify-between">
            <p className="text-sm text-slate-500">
              Showing{" "}
              <span className="font-semibold text-slate-900">
                {filteredIdeas.length}
              </span>{" "}
              {filteredIdeas.length === 1 ? "idea" : "ideas"}
            </p>
            <button
              onClick={() => setIsDrawerOpen(true)}
              className="flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition-all hover:bg-rose-50 hover:text-rose-600"
            >
              <Heart className="h-4 w-4" />
              Saved ({favorites.length})
            </button>
          </div>

          {filteredIdeas.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredIdeas.map((idea) => (
                <IdeaCard
                  key={idea.id}
                  idea={idea}
                  isFavorite={isFavorite(idea.id)}
                  onToggleFavorite={toggleFavorite}
                  onClick={() => setSelectedIdea(idea)}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white py-20 text-center">
              <div className="mb-4 rounded-full bg-slate-100 p-4">
                <svg
                  className="h-8 w-8 text-slate-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-slate-900">
                No matching ideas found
              </h3>
              <p className="mt-1 max-w-md text-sm text-slate-500">
                Try adjusting your search, category, or difficulty filters to
                find the perfect project.
              </p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("All");
                  setSelectedDifficulty("All");
                }}
                className="mt-6 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </main>

      <Footer />

      <IdeaModal
        idea={selectedIdea}
        isOpen={!!selectedIdea}
        onClose={() => setSelectedIdea(null)}
        isFavorite={selectedIdea ? isFavorite(selectedIdea.id) : false}
        onToggleFavorite={toggleFavorite}
      />

      <FavoritesDrawer
        favorites={favoriteIdeas}
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        onToggleFavorite={toggleFavorite}
        onSelect={setSelectedIdea}
        onClear={clearFavorites}
      />
    </div>
  );
}
