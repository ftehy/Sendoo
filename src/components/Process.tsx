import type { CSSProperties } from 'react';
import type { Copy } from '../content';
import { SectionHead } from './SectionHead';

export function Process({ t }: { t: Copy }) {
    return (
        <section className="sd-section" id="process">
            <SectionHead eyebrow={t.process.eyebrow} title={t.process.title} intro={t.process.intro} />
            <ol className="sd-steps">
                {t.process.steps.map((step, index) => (
                    <li key={step.name} className="sd-step" data-reveal style={{ '--i': index } as CSSProperties}>
                        <span className="sd-step-num">{String(index + 1).padStart(2, '0')}</span>
                        <h3>{step.name}</h3>
                        <p>{step.desc}</p>
                    </li>
                ))}
            </ol>
        </section>
    );
}
