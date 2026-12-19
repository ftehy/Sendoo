import { useRef } from 'react';
import type { PointerEvent } from 'react';

export function useTilt(range = 12) {
    const ref = useRef<HTMLDivElement>(null);

    const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
        const el = ref.current;
        if (!el) return;
        const box = el.getBoundingClientRect();
        const x = (event.clientX - box.left) / box.width - 0.5;
        const y = (event.clientY - box.top) / box.height - 0.5;
        el.style.setProperty('--ry', `${(x * range).toFixed(2)}deg`);
        el.style.setProperty('--rx', `${(-y * (range - 2)).toFixed(2)}deg`);
    };

    const onPointerLeave = () => {
        const el = ref.current;
        if (!el) return;
        el.style.setProperty('--ry', '0deg');
        el.style.setProperty('--rx', '0deg');
    };

    return { ref, onPointerMove, onPointerLeave };
}
