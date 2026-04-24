import { TECH_AND_INTEGRATIONS } from "~/data/content";

type Props = {
  headingId: string;
};

export function TechIntegrationsGrid({ headingId }: Props) {
  return (
    <>
      <div style={{ textAlign: "center", maxWidth: "46rem", margin: "0 auto" }}>
        <span className="section-label">{TECH_AND_INTEGRATIONS.sectionLabel}</span>
        <h2 id={headingId} style={{ marginTop: "0.5rem" }}>
          {TECH_AND_INTEGRATIONS.title}
        </h2>
        <p style={{ marginTop: "1rem", color: "var(--charcoal-soft)", lineHeight: 1.75 }}>{TECH_AND_INTEGRATIONS.intro}</p>
      </div>
      <div className="tech-groups-grid">
        {TECH_AND_INTEGRATIONS.groups.map((group) => (
          <div key={group.title} className="tech-group-card">
            <h3>{group.title}</h3>
            <ul className="tech-group-list">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
}
