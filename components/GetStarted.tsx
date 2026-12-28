import content from "@/content.json";
import { Button } from "@/components/Button";

function splitOnce(text: string, separator: string) {
  const index = text.indexOf(separator);
  if (index < 0) return [text, ""];
  return [text.slice(0, index + separator.trimEnd().length), text.slice(index + separator.length)];
}

export function GetStarted() {
  const copy = content.getStarted;
  const [titleLead, titleRest] = splitOnce(copy.title, "? ");
  const [bodyLead, bodyRest] = splitOnce(copy.body, ". ");

  return (
    <section className="get-started" id="get-started" aria-labelledby="get-started-heading">
      <div className="get-started-band">
        <div className="get-started-header">
          <p className="get-started-eyebrow">{copy.eyebrow}</p>
          <h2 className="get-started-title" id="get-started-heading">
            <span className="visually-hidden">{copy.title}</span>
            <span className="get-started-phone-lines" aria-hidden="true">
              {titleLead}
              <br />
              {titleRest}
            </span>
            <span className="get-started-wide-lines" aria-hidden="true">
              {copy.title}
            </span>
          </h2>
          <p className="get-started-body">
            <span className="visually-hidden">{copy.body}</span>
            <span className="get-started-phone-lines" aria-hidden="true">
              {bodyLead}
              <br />
              {bodyRest}
            </span>
            <span className="get-started-wide-lines" aria-hidden="true">
              {copy.body}
            </span>
          </p>
        </div>
        <Button href="/submit" variant="inverse">
          {copy.button}
        </Button>
      </div>
    </section>
  );
}
