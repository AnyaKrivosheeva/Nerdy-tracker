import type { MediaType } from "../types/media";
import Button from "./UI/Button";

type Props = {
    activeCategory: MediaType;
    setActiveCategory: (activeCategory: MediaType) => void;
}

const categories: MediaType[] = ["movies", "series", "books", "games"];

export default function NavBar(props: Props) {
    const {
        activeCategory,
        setActiveCategory,
    } = props;

    return (
        <div className="flex gap-5 justify-center justify-items-center flex-wrap">
            {categories.map(category => (
                <Button
                    key={category}
                    onClick={() => setActiveCategory(category)}
                    className={activeCategory === category ? "bg-cyan-500!" : ""}>
                    {category.toUpperCase()}
                </Button>
            ))}
        </div>
    )
}