import type { FilterMedia } from "../types/filters";
import type { Book, MediaItemBase, Movie, Series } from "../types/media";

type Props = {
    filter: FilterMedia;
    currentItems: MediaItemBase[] | Movie[] | Series[] | Book[];
    filteredItems: MediaItemBase[];
}

export default function Counter(props: Props) {
    const {
        filter,
        currentItems,
        filteredItems,
    } = props;

    return (
        <>
            {filter === "all" && <div className="text-sm text-white/90 bg-cyan-800 px-1.5 py-0.5 rounded-sm">Total: {currentItems.length}</div>}
            {filter === "completed" && <div className="text-sm text-white/90 bg-cyan-800 px-1.5 py-0.5 rounded-sm">Completed: {filteredItems.length}/<span>{currentItems.length}</span></div>}
            {filter === "uncompleted" && <div className="text-sm text-white/90 bg-cyan-800 px-1.5 py-0.5 rounded-sm">To complete: {filteredItems.length}/<span>{currentItems.length}</span></div>}
        </>

    )
}