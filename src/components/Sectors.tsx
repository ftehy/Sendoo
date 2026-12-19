import type { Copy } from '../content';
import { SectionHead } from './SectionHead';
import { WorkRing } from './WorkRing';

export function Sectors({ t }: { t: Copy }) {
    return (
        <section className="sd-section sd-sector" id="sectors">
            <SectionHead eyebrow={t.work.eyebrow} title={t.work.title} intro={t.work.intro} />
            <WorkRing
                items={t.work.items}
                hint={t.work.hint}
                prev={t.work.prev}
                next={t.work.next}
                label={t.work.title}
            />
        </section>
    );
}
