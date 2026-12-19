import type { Copy } from '../content';

export function Marquee({ t }: { t: Copy }) {
    return (
        <section className="sd-marquee" aria-label={t.caps.label}>
            <div className="sd-marquee-track">
                {[0, 1].map((copyIndex) => (
                    <ul className="sd-marquee-row" key={copyIndex} aria-hidden={copyIndex === 1}>
                        {t.caps.items.map((item) => (
                            <li key={item + copyIndex}>{item}</li>
                        ))}
                    </ul>
                ))}
            </div>
        </section>
    );
}
