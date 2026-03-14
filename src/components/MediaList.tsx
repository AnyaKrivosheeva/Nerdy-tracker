import type { MediaUnion } from "../types/media";
import MediaItem from "./MediaItem";

type Props = {
    items: MediaUnion[];
    onDelete: (id: number) => void;
    onToggle: (id: number) => void;
}

export default function MediaList(props: Props) {
    const {
        items,
        onDelete,
        onToggle,
    } = props;

    if (items.length === 0) {
        return <p className="text-white/90 text-center">No items yet</p>
    }

    return (
        <div className="flex flex-col justify-center gap-3">
            {
                items.map(item => (
                    <MediaItem
                        key={item.id}
                        item={item}
                        onDelete={onDelete}
                        onToggle={onToggle}
                    />
                ))
            }
        </div>
    )
}