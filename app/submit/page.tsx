import content from "@/content.json";
import { Steps, type ProgressStep } from "@/components/Steps";
import { SubmitForm } from "@/components/SubmitForm";

export default function SubmitPage() {
  const { eyebrow, title, body, nextLabel, progress } = content.submit;

  return (
    <main id="content" className="submit-page" tabIndex={-1}>
      <div className="submit-intro">
        <div className="submit-rule">
          <p className="submit-eyebrow">{eyebrow}</p>
        </div>
        <h1 className="submit-title">{title}</h1>
        <p className="submit-body">{body}</p>
        <h2 className="submit-eyebrow" id="submit-next">
          {nextLabel}
        </h2>
        <Steps variant="progress" steps={progress as ProgressStep[]} labelledBy="submit-next" />
      </div>
      <SubmitForm />
    </main>
  );
}
