import type { Copy, Lang } from '../content';
import { brand, demoHref, waHref } from '../content';
import { Icon } from './Icons';
import { Wordmark } from './Wordmark';

type NavProps = {
    t: Copy;
    lang: Lang;
    theme: 'dark' | 'light';
    onSwitchLang: () => void;
    onSwitchTheme: () => void;
};

export function Nav({ t, lang, theme, onSwitchLang, onSwitchTheme }: NavProps) {
    return (
        <header className="sd-nav">
            <a className="sd-brand" href="#top" aria-label={brand}>
                <Wordmark />
            </a>
            <nav className="sd-links" aria-label={lang === 'ar' ? 'أقسام الموقع' : 'Sections'}>
                <a href="#services">{t.nav.services}</a>
                <a href="#sectors">{t.nav.sectors}</a>
                <a href="#process">{t.nav.process}</a>
                <a href="#why">{t.nav.why}</a>
                <a href="#faq">{t.nav.faq}</a>
            </nav>
            <div className="sd-tools">
                <a className="sd-btn sd-btn-ghost sd-nav-demo" href={demoHref} target="_blank" rel="noopener noreferrer">
                    {lang === 'ar' ? 'ديمو' : 'Demo'}
                </a>
                <button type="button" className="sd-icon-btn sd-lang" onClick={onSwitchLang} aria-label={t.footer.lang}>
                    <Icon name="globe" size={16} />
                    <span>{t.langLabel}</span>
                </button>
                <button type="button" className="sd-icon-btn" onClick={onSwitchTheme} aria-label={t.footer.theme}>
                    <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={17} />
                </button>
                <a className="sd-btn sd-btn-ghost sd-nav-cta" href={waHref} target="_blank" rel="noopener noreferrer">
                    <Icon name="wa" size={16} />
                    {t.navCta}
                </a>
            </div>
        </header>
    );
}
