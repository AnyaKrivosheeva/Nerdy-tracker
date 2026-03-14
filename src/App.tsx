import NavBar from "./components/NavBar"
import type { Book, Game, MediaState, MediaType, Movie, Series } from "./types/media"
import MediaForm from "./components/MediaForm";
import Filter from "./components/Filter";
import type { FilterMedia, SortType } from "./types/filters";
import MediaList from "./components/MediaList";
import useLocalStorage from "./hooks/useLocalStorage";
import { useMemo } from "react";
import Sort from "./components/Sort";
import Counter from "./components/Counter";

function App() {
  const [activeCategory, setActiveCategory] = useLocalStorage<MediaType>("activeCategory", "movies");

  const [filter, setFilter] = useLocalStorage<FilterMedia>("filterMedia", "all");

  const [media, setMedia] = useLocalStorage<MediaState>("mediaData", { movies: [], series: [], books: [], games: [] });

  const [sortType, setSortType] = useLocalStorage<SortType>("mediaSortType", "none");


  const currentItems = media[activeCategory] ?? [];

  const filteredItems = useMemo(() => {
    return currentItems.filter(item => {
      if (filter === "completed") return item.completed;
      if (filter === "uncompleted") return !item.completed;
      return true;
    });
  }, [currentItems, filter]);

  const sortedProducts = useMemo(() => {
    if (sortType === "none") {
      return [...filteredItems]
    }

    const sorted = [...filteredItems];

    switch (sortType) {
      case 'completed-first':
        sorted.sort((a, b) => Number(b.completed) - Number(a.completed))
        break;
      case 'uncompleted-first':
        sorted.sort((a, b) => Number(a.completed) - Number(b.completed))
        break;
      default:
        break;
    }

    return sorted;
  }, [filteredItems, sortType])

  const addItem = (item: Movie | Series | Book | Game) => {
    setMedia(prev => ({
      ...prev,
      [activeCategory]: [...prev[activeCategory], item]
    }))
  }

  const deleteItem = (id: number) => {
    const confirmed = window.confirm("Are you sure you want to delete this item?");
    if (!confirmed) return;

    setMedia(prev => ({
      ...prev,
      [activeCategory]: prev[activeCategory].filter(item => item.id !== id)
    }))
  }

  const toggleItem = (id: number) => {
    setMedia(prev => ({
      ...prev,
      [activeCategory]: prev[activeCategory].map(item =>
        item.id === id
          ? { ...item, completed: !item.completed }
          : item)
    }))
  }

  return (
    <div className="flex flex-col justify-center justify-items-center gap-7 p-5 relative z-10 ">
      <h1 className="text-center text-5xl text-fuchsia-400 text-shadow-lg/40 mb-3">Nerdy Tracker</h1>
      <NavBar activeCategory={activeCategory} setActiveCategory={setActiveCategory} />
      <main className="max-w-sm flex flex-col justify-center justify-items-center gap-4">
        <MediaForm onAdd={addItem} type={activeCategory} />
        <Filter filter={filter} setFilter={setFilter} />
        <div className="flex justify-between items-baseline gap-5">
          <Sort sortType={sortType} setSortType={setSortType} />
          <Counter filter={filter} currentItems={currentItems} filteredItems={filteredItems} />
        </div>
        <div className="max-h-80 overflow-y-auto pr-2 mb-5 mt-5">
          <MediaList items={sortedProducts} onDelete={deleteItem} onToggle={toggleItem} />
        </div>
      </main>
    </div>
  )
}

export default App
