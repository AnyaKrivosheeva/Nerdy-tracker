import type { ReactNode } from "react";

type Props = {
    children: ReactNode;
    onClick?: () => void;
    className?: string;
    type?: "button" | "submit" | "reset";
}

export default function Button(props: Props) {
    const {
        children,
        onClick,
        className = "",
        type = "button",
    } = props;

    return (
        <button
            onClick={onClick}
            type={type}
            className={`text-sm px-3 py-1 rounded-lg bg-cyan-700 text-white hover:bg-cyan-500 transition cursor-pointer shadow-md ${className}`}>
            {children}
        </button>
    )
}