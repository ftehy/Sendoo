import type { CSSProperties } from 'react';
import type { Copy } from '../content';
import { SectionHead } from './SectionHead';

export function Faq({ t }: { t: Copy }) {
    return (
        <section className="sd-section sd-faq" id="faq">
            <SectionHead eyebrow={t.faq.eyebrow} title={t.faq.title} />
            <div className="sd-accordions">
                {t.faq.items.map((item, index) => (
                    <details key={item.q} className="sd-acc" data-reveal style={{ '--i': index } as CSSProperties}>
                        <summary>
                            <span>{item.q}</span>
                            <span className="sd-acc-plus" aria-hidden="true" />
                        </summary>
                        <p>{item.a}</p>
                    </details>
                ))}
            </div>
        </section>
    );
}
