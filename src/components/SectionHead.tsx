type SectionHeadProps = {
    eyebrow: string;
    title: string;
    intro?: string;
};

export function SectionHead({ eyebrow, title, intro }: SectionHeadProps) {
    return (
        <div className="sd-head" data-reveal>
            <p className="sd-eyebrow">{eyebrow}</p>
            <h2 className="sd-h2">{title}</h2>
            {intro ? <p className="sd-sub">{intro}</p> : null}
        </div>
    );
}
