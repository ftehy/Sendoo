import { useEffect, useState } from 'react';
import { read, write } from '../lib/store';

export function usePreference<T extends string>(key: string, fallback: T, allowed: readonly T[]) {
    const [value, setValue] = useState<T>(() => {
        const saved = read(key);
        return allowed.includes(saved as T) ? (saved as T) : fallback;
    });

    useEffect(() => {
        write(key, value);
    }, [key, value]);

    return [value, setValue] as const;
}
