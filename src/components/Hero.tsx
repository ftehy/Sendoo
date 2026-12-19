import type { Copy, Lang } from '../content';
import { demoHref, waHref } from '../content';
import { Icon } from './Icons';
import { HeroVisual } from './HeroVisual';

export function Hero({ t, lang }: { t: Copy; lang: Lang }) {
    return (
        <section className="sd-hero">
            <div className="sd-hero-copy">
                <p className="sd-eyebrow">
                    <span className="sd-dot" aria-hidden="true" />
                    {t.hero.eyebrow}
                </p>
                <h1 className="sd-h1">
                    <span className="sd-h1-line">{t.hero.titleA}</span>
                    <span className="sd-grad sd-h1-line">{t.hero.titleAccent}</span>
                </h1>
                <p className="sd-h1-sub">{t.hero.titleB}</p>
                <p className="sd-lead">{t.hero.sub}</p>
                <div className="sd-hero-actions">
                    <a className="sd-btn sd-btn-primary" href={waHref} target="_blank" rel="noopener noreferrer">
                        <Icon name="wa" size={19} />
                        {t.hero.primary}
                    </a>
                    <a className="sd-btn sd-btn-ghost" href={demoHref} target="_blank" rel="noopener noreferrer">
                        {lang === 'ar' ? 'جرّب الديمو' : 'Try the demo'}
                    </a>
                    <a className="sd-btn sd-btn-quiet" href="#sectors">
                        {t.hero.secondary}
                        <Icon name="arrow" size={17} />
                    </a>
                </div>
                <ul className="sd-chips">
                    {t.hero.chips.map((chip) => (
                        <li key={chip}>{chip}</li>
                    ))}
                </ul>
            </div>
            <HeroVisual t={t} lang={lang} />
        </section>
    );
}
