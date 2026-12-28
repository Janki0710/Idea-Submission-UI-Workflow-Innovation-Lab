import content from "@/content.json";

export function WhoWeAre() {
  const [first, second] = content.whoWeAre.statement.split("\n");

  return (
    <section className="who-we-are" id="who-we-are" aria-labelledby="who-we-are-heading">
      <p className="who-we-are-eyebrow" id="who-we-are-heading">
        {content.whoWeAre.eyebrow}
      </p>
      <p className="who-we-are-statement">
        {first}
        {second ? (
          <>
            <br className="who-we-are-break" />
            <span className="who-we-are-space"> </span>
            {second}
          </>
        ) : null}
      </p>
    </section>
  );
}
