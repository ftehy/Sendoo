import React, { useEffect, useRef, useState } from 'react';
import type { WorkItem } from '../content';
import { Icon } from './Icons';
import { lqip } from '../photos/lqip';
import factorySmall from '../photos/factory-800.webp';
import pharmacySmall from '../photos/pharmacy-800.webp';
import warehouseSmall from '../photos/warehouse-800.webp';
import retailSmall from '../photos/retail-800.webp';
import workshopSmall from '../photos/workshop-800.webp';
import restaurantSmall from '../photos/restaurant-800.webp';
import clinicSmall from '../photos/clinic-800.webp';
import opsSmall from '../photos/ops-800.webp';
import tradingSmall from '../photos/trading-800.webp';
import factory from '../photos/factory.webp';
import pharmacy from '../photos/pharmacy.webp';
import warehouse from '../photos/warehouse.webp';
import retail from '../photos/retail.webp';
import workshop from '../photos/workshop.webp';
import restaurant from '../photos/restaurant.webp';
import clinic from '../photos/clinic.webp';
import ops from '../photos/ops.webp';
import trading from '../photos/trading.webp';

const small: Record<string, string> = {
    factory: factorySmall,
    pharmacy: pharmacySmall,
    warehouse: warehouseSmall,
    retail: retailSmall,
    workshop: workshopSmall,
    restaurant: restaurantSmall,
    clinic: clinicSmall,
    ops: opsSmall,
    trading: tradingSmall,
};

const big: Record<string, string> = { factory, pharmacy, warehouse, retail, workshop, restaurant, clinic, ops, trading };

type Props = { items: WorkItem[]; hint: string; prev: string; next: string; label: string };

export function WorkRing({ items, hint, prev, next, label }: Props) {
    const n = items.length;
    const step = 360 / n;
    const angleRef = useRef(0);
    const ringRef = useRef<HTMLDivElement>(null);
    const sceneRef = useRef<HTMLDivElement>(null);
    const drag = useRef({ active: false, startX: 0, startAngle: 0, moved: 0 });
    const snapping = useRef(false);
    const [active, setActive] = useState(0);
    const [visible, setVisible] = useState(false);
    const [ready, setReady] = useState<Set<number>>(() => new Set());

    const setRing = (deg: number) => {
        angleRef.current = deg;
        if (ringRef.current) ringRef.current.style.transform = `rotateY(${deg}deg)`;
    };
    const syncActive = () => {
        const idx = ((Math.round(-angleRef.current / step) % n) + n) % n;
        setActive((prevIdx) => (prevIdx === idx ? prevIdx : idx));
    };

    const want = (i: number) => {
        setReady((prevSet) => {
            const nextSet = new Set(prevSet);
            let changed = false;
            for (const k of [i, (i + 1) % n, (i - 1 + n) % n]) {
                if (!nextSet.has(k)) {
                    nextSet.add(k);
                    changed = true;
                }
            }
            return changed ? nextSet : prevSet;
        });
    };

    // only the cards near the front of the ring hold a real photo, and only once the ring is in view
    useEffect(() => {
        if (visible) want(active);
    }, [active, visible]);

    // stop the animation loop while the ring is off screen
    useEffect(() => {
        const el = sceneRef.current;
        if (!el || typeof IntersectionObserver === 'undefined') {
            setVisible(true);
            return;
        }
        const io = new IntersectionObserver(
            (entries) => setVisible(entries[0].isIntersecting),
            { rootMargin: '200px 0px' }
        );
        io.observe(el);
        return () => io.disconnect();
    }, []);

    useEffect(() => {
        if (!visible) return;
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let raf = 0;
        let last = performance.now();
        const tick = (t: number) => {
            const dt = Math.min(80, t - last);
            last = t;
            if (!reduced && !drag.current.active && !snapping.current) {
                setRing(angleRef.current - dt * 0.004);
                syncActive();
            }
            raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, [visible]);

    useEffect(() => {
        if (!visible) return;
        let lastY = window.scrollY;
        const onScroll = () => {
            const y = window.scrollY;
            const dy = y - lastY;
            lastY = y;
            if (dy && !drag.current.active && !snapping.current) {
                setRing(angleRef.current - dy * 0.12);
                syncActive();
            }
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, [visible]);

    const animateTo = (deg: number) => {
        const el = ringRef.current;
        snapping.current = true;
        if (el) el.style.transition = 'transform .6s cubic-bezier(.22,.61,.36,1)';
        setRing(deg);
        syncActive();
        window.setTimeout(() => {
            if (el) el.style.transition = '';
            snapping.current = false;
        }, 620);
    };

    const goTo = (i: number) => {
        want(((i % n) + n) % n);
        const target = -i * step;
        const k = Math.round((angleRef.current - target) / 360);
        animateTo(target + k * 360);
    };

    const onDown = (e: React.PointerEvent<HTMLDivElement>) => {
        drag.current = { active: true, startX: e.clientX, startAngle: angleRef.current, moved: 0 };
        sceneRef.current?.classList.add('is-dragging');
        try {
            sceneRef.current?.setPointerCapture(e.pointerId);
        } catch {}
    };
    const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
        if (!drag.current.active) return;
        const dx = e.clientX - drag.current.startX;
        drag.current.moved = Math.max(drag.current.moved, Math.abs(dx));
        setRing(drag.current.startAngle + dx * 0.28);
        syncActive();
    };
    const onUp = () => {
        if (!drag.current.active) return;
        drag.current.active = false;
        sceneRef.current?.classList.remove('is-dragging');
        animateTo(Math.round(angleRef.current / step) * step);
    };

    return (
        <div className="sd-ring-wrap">
            <div
                className="sd-ring-scene"
                ref={sceneRef}
                role="group"
                aria-roledescription="carousel"
                aria-label={label}
                tabIndex={0}
                onPointerDown={onDown}
                onPointerMove={onMove}
                onPointerUp={onUp}
                onPointerCancel={onUp}
                onPointerLeave={onUp}
                onKeyDown={(e) => {
                    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
                        e.preventDefault();
                        goTo(active + (e.key === 'ArrowRight' ? 1 : -1));
                    }
                }}
            >
                <div className="sd-ring-glow" aria-hidden="true" />
                <div className="sd-ring" ref={ringRef}>
                    {items.map((item, i) => {
                        const isReady = ready.has(i);
                        return (
                            <figure
                                key={item.key}
                                className={'sd-ring-item' + (i === active ? ' is-active' : '')}
                                style={{ ['--a' as string]: String(i * step) } as React.CSSProperties}
                            >
                                <button
                                    type="button"
                                    className="sd-ring-btn"
                                    onClick={() => {
                                        if (drag.current.moved < 8) goTo(i);
                                    }}
                                    tabIndex={i === active ? 0 : -1}
                                    aria-label={item.title}
                                >
                                    <img
                                        src={isReady ? small[item.key] : undefined}
                                        srcSet={isReady ? `${small[item.key]} 800w, ${big[item.key]} 1238w` : undefined}
                                        sizes="(max-width: 620px) 262px, 300px"
                                        alt={item.title}
                                        width={560}
                                        height={420}
                                        loading="lazy"
                                        decoding="async"
                                        draggable={false}
                                        style={{ backgroundImage: `url(${lqip[item.key]})` }}
                                    />
                                    <span className="sd-ring-shine" aria-hidden="true" />
                                    <span className="sd-ring-tag">{item.title}</span>
                                </button>
                            </figure>
                        );
                    })}
                </div>
            </div>
            <div className="sd-ring-meta">
                <button type="button" className="sd-ring-arrow" onClick={() => goTo(active - 1)} aria-label={prev}>
                    <Icon name="left" size={18} />
                </button>
                <div className="sd-ring-caption" aria-live="polite">
                    <span className="sd-ring-idx" dir="ltr">
                        {String(active + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
                    </span>
                    <strong>{items[active].title}</strong>
                    <span>{items[active].line}</span>
                </div>
                <button type="button" className="sd-ring-arrow" onClick={() => goTo(active + 1)} aria-label={next}>
                    <Icon name="right" size={18} />
                </button>
            </div>
            <p className="sd-ring-hint">{hint}</p>
        </div>
    );
}
