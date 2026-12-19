import { copy } from './content';
import type { Lang } from './content';
import { usePreference } from './hooks/usePreference';
import { useReveal } from './hooks/useReveal';
import { Backdrop } from './components/Backdrop';
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { Services } from './components/Services';
import { Sectors } from './components/Sectors';
import { Process } from './components/Process';
import { Why } from './components/Why';
import { Faq } from './components/Faq';
import { CallToAction } from './components/CallToAction';
import { Footer } from './components/Footer';

type Theme = 'dark' | 'light';

const LANGS: readonly Lang[] = ['ar', 'en'];
const THEMES: readonly Theme[] = ['dark', 'light'];

export function App() {
    const [lang, setLang] = usePreference<Lang>('sd-lang', 'ar', LANGS);
    const [theme, setTheme] = usePreference<Theme>('sd-theme', 'dark', THEMES);
    const t = copy[lang];

    useReveal(lang);

    return (
        <div className="sd-root" data-theme={theme} dir={t.dir} lang={lang}>
            <Backdrop />
            <Nav
                t={t}
                lang={lang}
                theme={theme}
                onSwitchLang={() => setLang(lang === 'ar' ? 'en' : 'ar')}
                onSwitchTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            />
            <main id="top">
                <Hero t={t} lang={lang} />
                <Marquee t={t} />
                <Services t={t} />
                <Sectors t={t} />
                <Process t={t} />
                <Why t={t} />
                <Faq t={t} />
                <CallToAction t={t} />
            </main>
            <Footer t={t} />
        </div>
    );
}
