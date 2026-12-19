import { useEffect } from 'react';

export function useReveal(key: unknown) {
    useEffect(() => {
        const blocks = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
        if (!blocks.length || typeof IntersectionObserver === 'undefined') return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        document.documentElement.classList.add('sd-rv');
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    entry.target.classList.add('is-in');
                    observer.unobserve(entry.target);
                });
            },
            { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
        );
        blocks.forEach((block) => observer.observe(block));

        return () => {
            observer.disconnect();
            document.documentElement.classList.remove('sd-rv');
        };
    }, [key]);
}
