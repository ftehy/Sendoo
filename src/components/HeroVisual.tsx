import { useState } from 'react';
import type { Copy, Lang } from '../content';
import { Icon } from './Icons';
import { useTilt } from '../hooks/useTilt';
import { useVideoReady } from '../hooks/useVideoReady';

const POSTER = 'hero/hero-poster.jpg';
const POSTER_480 = 'hero/hero-poster-480.jpg';

function usePrefersReducedMotion() {
    const [reduced] = useState(
        () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
    return reduced;
}

export function HeroVisual({ t, lang }: { t: Copy; lang: Lang }) {
    const reduced = usePrefersReducedMotion();
    const tilt = useTilt();
    const withVideo = useVideoReady(!reduced);

    return (
        <div
            className="sd-hero-visual"
            ref={tilt.ref}
            onPointerMove={tilt.onPointerMove}
            onPointerLeave={tilt.onPointerLeave}
        >
            <div className="sd-portrait-glow" aria-hidden="true" />
            <div className="sd-ringline" aria-hidden="true" />
            <figure className="sd-portrait sd-avatar">
                <img
                    className="sd-avatar-poster"
                    src={POSTER}
                    srcSet={`${POSTER_480} 480w, ${POSTER} 820w`}
                    sizes="(max-width: 640px) 92vw, 440px"
                    alt={t.hero.portraitAlt}
                    fetchPriority="high"
                    decoding="async"
                />
                {withVideo ? (
                    <video
                        className="sd-avatar-video"
                        poster={POSTER}
                        autoPlay
                        loop
                        muted
                        playsInline
                        preload="auto"
                        aria-hidden="true"
                        onPlaying={(event) => event.currentTarget.classList.add('is-playing')}
                    >
                        <source src="hero/sendoo-hero.webm" type="video/webm" />
                        <source src="hero/sendoo-hero.mp4" type="video/mp4" />
                    </video>
                ) : null}
            </figure>
            <div className="sd-float sd-float-1" aria-hidden="true">
                <span className="sd-float-ico">
                    <Icon name="check" size={14} />
                </span>
                Odoo Online
            </div>
            <div className="sd-float sd-float-2" aria-hidden="true">
                <span className="sd-float-ico">
                    <Icon name="check" size={14} />
                </span>
                {lang === 'ar' ? 'سيرفرات خاصة' : 'Own servers'}
            </div>
        </div>
    );
}
