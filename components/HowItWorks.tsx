import content from "@/content.json";
import { Steps } from "@/components/Steps";

export function HowItWorks() {
  return (
    <section className="how-it-works" id="how-it-works" aria-labelledby="how-it-works-heading">
      <div className="how-it-works-rule">
        <h2 className="how-it-works-eyebrow" id="how-it-works-heading">
          {content.howItWorks.eyebrow}
        </h2>
      </div>
      <Steps steps={content.howItWorks.steps} />
    </section>
  );
}
