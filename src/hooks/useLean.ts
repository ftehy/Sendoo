import type { PointerEvent } from 'react';

export function useLean(strength = 3.4) {
    const onPointerMove = (event: PointerEvent<HTMLElement>) => {
        if (event.pointerType !== 'mouse') return;
        const el = event.currentTarget;
        const box = el.getBoundingClientRect();
        const x = (event.clientX - box.left) / box.width;
        const y = (event.clientY - box.top) / box.height;
        el.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
        el.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
        el.style.setProperty('--tx', `${((0.5 - y) * strength).toFixed(2)}deg`);
        el.style.setProperty('--ty', `${((x - 0.5) * strength).toFixed(2)}deg`);
    };

    const onPointerLeave = (event: PointerEvent<HTMLElement>) => {
        event.currentTarget.style.setProperty('--tx', '0deg');
        event.currentTarget.style.setProperty('--ty', '0deg');
    };

    return { onPointerMove, onPointerLeave };
}
