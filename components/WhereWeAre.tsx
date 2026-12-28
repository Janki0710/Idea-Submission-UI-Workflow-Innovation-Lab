import content from "@/content.json";

const MAP_WIDTH = 880;
const MAP_HEIGHT = 474;

function Marker({ kind, size }: { kind: string; size: "list" | "map" | "legend" }) {
  return <span className={`where-marker is-${kind} is-${size}`} aria-hidden="true" />;
}

export function WhereWeAre() {
  const copy = content.whereWeAre;
  const [titleStart, ...titleRest] = copy.title.split(" ");
  const titleEnd = titleRest.pop() ?? "";

  return (
    <section className="where-we-are" id="where-we-are" aria-labelledby="where-we-are-heading">
      <div className="where-we-are-rule">
        <h2 className="where-we-are-eyebrow" id="where-we-are-heading">
          {copy.eyebrow}
        </h2>
      </div>
      <div className="where-we-are-body">
        <div className="where-we-are-vision">
          <h3 className="where-we-are-title">
            {titleStart}
            <br className="where-we-are-title-break" /> {titleRest.join(" ")}
            <br className="where-we-are-title-break" /> {titleEnd}
          </h3>
          <p className="where-we-are-copy">{copy.body}</p>
          {copy.groups.map((group) => (
            <div className="where-we-are-group" key={group.label}>
              <p className="where-we-are-status">
                <Marker kind={group.marker} size="list" />
                <span>{group.label}</span>
              </p>
              {group.places.map((place) => (
                <p className="where-we-are-place" key={place}>
                  {place}
                </p>
              ))}
            </div>
          ))}
        </div>
        <div className="where-we-are-map">
          <div className="region-map">
            <div className="region-map-stage">
              <img src="/images/region-map.svg" width={MAP_WIDTH} height={MAP_HEIGHT} alt={copy.mapAlt} />
              <p className="region-map-lake">{copy.lake}</p>
              {copy.mapPlaces.map((place) => (
                <span key={place.name}>
                  <span
                    className={`where-marker is-${place.marker} is-map`}
                    style={{ left: place.x, top: place.y }}
                    aria-hidden="true"
                  />
                  <span className="region-map-label" style={{ left: place.labelX, top: place.labelY }}>
                    {place.name}
                  </span>
                </span>
              ))}
            </div>
          </div>
          <div className="where-we-are-legend">
            {copy.legend.map((item) => (
              <p className="where-we-are-key" key={item.label}>
                <Marker kind={item.marker} size="legend" />
                <span>{item.label}</span>
              </p>
            ))}
            <p className="where-we-are-note">{copy.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
