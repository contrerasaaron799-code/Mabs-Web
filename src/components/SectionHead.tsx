interface SectionHeadProps {
  index: string;
  kicker: string;
  title: string;
  intro?: string;
  id?: string;
}

export function SectionHead({ index, kicker, title, intro, id }: SectionHeadProps) {
  return (
    <div className="section-head">
      <span className="section-index" aria-hidden="true">
        {index}
      </span>
      <div>
        <span className="section-kicker">{kicker}</span>
        <h2 id={id} className="section-title">
          {title}
        </h2>
        {intro && <p className="section-intro">{intro}</p>}
      </div>
    </div>
  );
}
