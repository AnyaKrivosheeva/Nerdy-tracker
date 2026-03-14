export type MediaType = "movies" | "series" | "books" | "games";

export type MediaItemBase = {
    id: number;
    title: string;
    completed: boolean;
}

export type Movie = MediaItemBase & {
    year?: number;
}

export type Series = MediaItemBase & {
    year?: number;
}

export type Book = MediaItemBase & {
    author: string;
}

export type Game = MediaItemBase;

export type MediaUnion = Movie | Series | Book | Game;

export type MediaState = {
    movies: Movie[];
    series: Series[];
    books: Book[];
    games: Game[];
}