import type { FilterMedia } from "../types/filters"

type Props = {
    filter: FilterMedia;
    setFilter: (filter: FilterMedia) => void;
}

const filters: FilterMedia[] = ["all", "completed", "uncompleted"];

export default function Filter(props: Props) {
    const {
        filter,
        setFilter,
    } = props;

    return (
        <div className="flex flex-wrap justify-center gap-3">
            {filters.map(item => (
                <button
                    key={item}
                    onClick={() => setFilter(item)}
                    className={`cursor-pointer text-sm text-fuchsia-400/80 hover:text-fuchsia-400 ${filter === item ? "text-fuchsia-400! font-semibold" : ""}`}>
                    {item.toUpperCase()}
                </button>
            ))}
        </div>
    )
}