import type { CSSProperties } from 'react';
import type { Copy } from '../content';
import { SectionHead } from './SectionHead';

export function Why({ t }: { t: Copy }) {
    return (
        <section className="sd-section" id="why">
            <SectionHead eyebrow={t.why.eyebrow} title={t.why.title} />
            <div className="sd-grid4">
                {t.why.items.map((item, index) => (
                    <article className="sd-mini" key={item.title} data-reveal style={{ '--i': index } as CSSProperties}>
                        <h3>{item.title}</h3>
                        <p>{item.desc}</p>
                    </article>
                ))}
            </div>
        </section>
    );
}
