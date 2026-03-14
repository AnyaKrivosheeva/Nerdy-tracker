import type { MediaUnion } from "../types/media";
import Button from "./UI/Button";

type Props = {
    item: MediaUnion;
    onDelete: (id: number) => void;
    onToggle: (id: number) => void;
}

export default function MediaItem(props: Props) {
    const {
        item,
        onDelete,
        onToggle,
    } = props;

    return (
        <div className="flex gap-2.5 text-white/90 items-center justify-between bg-cyan-700/20 rounded-sm py-0.5 px-1">
            <div className="flex gap-5 items-center">
                <label className="flex items-center cursor-pointer">
                    <input
                        type="checkbox"
                        checked={item.completed}
                        onChange={() => onToggle(item.id)}
                        className="sr-only peer"
                    />
                    <div className="w-5 h-5 border-2 border-cyan-700 rounded flex items-center justify-center peer-checked:border-fuchsia-500 transition">
                        <svg
                            className={`w-6 h-6 text-fuchsia-500 transition ${item.completed ? "opacity-100" : "opacity-0"
                                }`}
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3"
                        >
                            <path d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                </label>

                <div>{item.title}</div>
                {"year" in item && <span>{` (${item.year})`}</span>}
                {"author" in item && <span>{` — ${item.author}`}</span>}
            </div>

            <Button onClick={() => onDelete(item.id)} className="px-0.5! py-0.5! rounded-sm ml-5">
                <svg
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                >
                    <path d="M3 6h18" />
                    <path d="M8 6V4h8v2" />
                    <path d="M19 6l-1 14H6L5 6" />
                    <path d="M10 11v6M14 11v6" />
                </svg>
            </Button>
        </div>
    )
}