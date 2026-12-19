import type { CSSProperties } from 'react';
import type { Copy } from '../content';
import { Icon } from './Icons';
import { SectionHead } from './SectionHead';
import { useLean } from '../hooks/useLean';

const icons = ['cloud', 'server', 'code'] as const;

function ServiceCard({ item, index }: { item: Copy['services']['items'][number]; index: number }) {
    const lean = useLean();
    return (
        <article
            className="sd-card"
            data-reveal
            style={{ '--i': index } as CSSProperties}
            onPointerMove={lean.onPointerMove}
            onPointerLeave={lean.onPointerLeave}
        >
            <div className="sd-card-top">
                <span className="sd-card-ico">
                    <Icon name={icons[index]} size={22} />
                </span>
                <span className="sd-tag">{item.tag}</span>
            </div>
            <h3>{item.name}</h3>
            <p>{item.desc}</p>
            <ul className="sd-points">
                {item.points.map((point) => (
                    <li key={point}>
                        <Icon name="check" size={15} />
                        {point}
                    </li>
                ))}
            </ul>
        </article>
    );
}

export function Services({ t }: { t: Copy }) {
    return (
        <section className="sd-section" id="services">
            <SectionHead eyebrow={t.services.eyebrow} title={t.services.title} intro={t.services.intro} />
            <div className="sd-cards">
                {t.services.items.map((item, index) => (
                    <ServiceCard item={item} index={index} key={item.name} />
                ))}
            </div>
        </section>
    );
}
