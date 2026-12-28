import content from "@/content.json";
import { Button } from "@/components/Button";

function splitOnce(text: string, separator: string) {
  const index = text.indexOf(separator);
  if (index < 0) return [text, ""];
  return [text.slice(0, index + separator.trimEnd().length), text.slice(index + separator.length)];
}

function PhoneBreak({ text, separator }: { text: string; separator: string }) {
  const [lead, rest] = splitOnce(text, separator);
  if (!rest) return lead;
  return (
    <>
      <span className="get-started-lead">{`${lead} `}</span>
      {rest}
    </>
  );
}

export function GetStarted() {
  const copy = content.getStarted;

  return (
    <section className="get-started" id="get-started" aria-labelledby="get-started-heading">
      <div className="get-started-band">
        <div className="get-started-header">
          <p className="get-started-eyebrow">{copy.eyebrow}</p>
          <h2 className="get-started-title" id="get-started-heading">
            <PhoneBreak text={copy.title} separator="? " />
          </h2>
          <p className="get-started-body">
            <PhoneBreak text={copy.body} separator=". " />
          </p>
        </div>
        <Button href="/submit" variant="inverse">
          {copy.button}
        </Button>
      </div>
    </section>
  );
}
