import { useEffect, useState } from 'react';

const START_DELAY_MS = 600;

export function useVideoReady(enabled: boolean) {
    const [ready, setReady] = useState(false);

    useEffect(() => {
        if (!enabled) return;
        const id = window.setTimeout(() => setReady(true), START_DELAY_MS);
        return () => window.clearTimeout(id);
    }, [enabled]);

    return ready;
}
