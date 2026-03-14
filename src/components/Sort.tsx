import type { SortType } from "../types/filters";

type Props = {
    sortType: SortType;
    setSortType: (data: SortType) => void;
}

export default function Sort(props: Props) {
    const {
        sortType,
        setSortType,
    } = props;

    return (
        <div className="text-white/90 bg-cyan-800 rounded-sm px-1 py-0 text-base shadow-sm">
            <select value={sortType} onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setSortType(e.target.value as SortType)} className="outline-none">
                <option value="none" className="bg-cyan-800 text-white/90">By relevance</option>
                <option value="completed-first" className="bg-cyan-800 text-white/90">Completed first</option>
                <option value="uncompleted-first" className="bg-cyan-800 text-white/90">Uncompleted first</option>
            </select>
        </div>
    )
}