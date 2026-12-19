import type { Copy } from '../content';
import { phoneDisplay, phoneIntl, waHref } from '../content';
import { Icon } from './Icons';

export function CallToAction({ t }: { t: Copy }) {
    return (
        <section className="sd-cta">
            <div className="sd-cta-inner" data-reveal>
                <h2 className="sd-h2">{t.cta.title}</h2>
                <p className="sd-sub">{t.cta.sub}</p>
                <a className="sd-btn sd-btn-primary sd-btn-lg" href={waHref} target="_blank" rel="noopener noreferrer">
                    <Icon name="wa" size={21} />
                    {t.cta.button}
                </a>
                <p className="sd-cta-alt">
                    {t.cta.alt}{' '}
                    <a href={`tel:${phoneIntl.replace(/\s/g, '')}`} dir="ltr">
                        {phoneDisplay}
                    </a>
                </p>
            </div>
        </section>
    );
}
