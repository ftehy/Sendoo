import type { Copy } from '../content';
import { phoneIntl } from '../content';
import { Wordmark } from './Wordmark';

export function Footer({ t }: { t: Copy }) {
    return (
        <footer className="sd-footer">
            <div className="sd-brand">
                <Wordmark />
            </div>
            <p>{t.footer.tagline}</p>
            <a className="sd-footer-phone" href={`tel:${phoneIntl.replace(/\s/g, '')}`} dir="ltr">
                {phoneIntl}
            </a>
            <span className="sd-copy">{t.footer.rights}</span>
        </footer>
    );
}
