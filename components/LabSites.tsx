import content from "@/content.json";

export function LabSites() {
  return (
    <section className="lab-sites" aria-label="Lab sites">
      <div className="lab-sites-group">
        <p className="lab-sites-label">{content.labSites.openNow}</p>
        {content.labSites.open.map((name) => (
          <p className="lab-site" key={name}>
            <img src="/assets/lab-dot-open.svg" width={10} height={10} alt="" />
            <span>{name}</span>
          </p>
        ))}
      </div>
      <div className="lab-sites-spacer" />
      <div className="lab-sites-group">
        <p className="lab-sites-label">{content.labSites.comingNext}</p>
        {content.labSites.next.map((name) => (
          <p className="lab-site is-next" key={name}>
            <img src="/assets/lab-dot-next.svg" width={8} height={8} alt="" />
            <span>{name}</span>
          </p>
        ))}
      </div>
    </section>
  );
}
