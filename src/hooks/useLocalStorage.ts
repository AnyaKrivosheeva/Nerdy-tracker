import { useEffect, useState } from "react";

function useLocalStorage<T>(key: string, initialValue: T) {
    const [storedValue, setCurrentValue] = useState<T>(() => {
        const saved = localStorage.getItem(key);
        return saved ? JSON.parse(saved) as T : initialValue;
    });

    useEffect(() => {
        localStorage.setItem(key, JSON.stringify(storedValue));
    }, [key, storedValue]);

    return [storedValue, setCurrentValue] as const;
};

export default useLocalStorage