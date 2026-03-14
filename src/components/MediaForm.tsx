import { useEffect, useRef, useState } from "react";
import type { MediaType, MediaUnion } from "../types/media";
import Button from "./UI/Button";

type Props = {
    type: MediaType;
    onAdd: (data: MediaUnion) => void;
}

export default function MediaForm(props: Props) {
    const {
        type,
        onAdd,
    } = props;

    const [title, setTitle] = useState("");
    const [year, setYear] = useState("");
    const [author, setAuthor] = useState("");

    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        inputRef.current?.focus();
    }, []);

    const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        const base = {
            id: Date.now(),
            title,
            completed: false
        }

        if (type === "movies" || type === "series") {
            const yearNum = Number(year);

            if (!year || Number.isNaN(yearNum)) {
                onAdd({ ...base })
            } else {
                onAdd({ ...base, year: Number(year) })
            }
        }

        if (type === "books") {
            onAdd({ ...base, author })
        }

        if (type === "games") {
            onAdd(base)
        }

        setTitle("")
        setYear("")
        setAuthor("")
        inputRef.current?.focus()
    }

    return (
        <form onSubmit={handleSubmit} className="flex justify-between gap-2 mb-4">
            <input
                placeholder="Title"
                value={title}
                required
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTitle(e.target.value)}
                ref={inputRef}
                autoFocus
                className="w-full px-1 py-0 text-white bg-cyan-800 rounded-lg outline-none shadow-sm focus:bg-cyan-700"
            />
            {
                (type === "movies" || type === "series") && (
                    <input
                        placeholder="Year"
                        value={year}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setYear(e.target.value)}
                        className="w-1/3 px-1 py-0 text-white bg-cyan-800 rounded-lg outline-none shadow-sm focus:bg-cyan-700"
                    />
                )
            }
            {
                type === "books" && (
                    <input
                        placeholder="Author"
                        value={author}
                        required
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setAuthor(e.target.value)}
                        className="w-1/2 px-1 py-0 text-white bg-cyan-800 rounded-lg outline-none shadow-sm focus:bg-cyan-700"
                    />
                )
            }
            <Button type="submit" className="bg-fuchsia-400/80 shadow-md hover:bg-fuchsia-500/80 ">Add</Button>
        </form>
    )
}