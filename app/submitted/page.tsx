import content from "@/content.json";
import { Button } from "@/components/Button";
import { FocusOnLoadHeading } from "@/components/FocusOnLoadHeading";
import { Steps } from "@/components/Steps";
import { TextLink } from "@/components/TextLink";

export default function SubmittedPage() {
  const { title, body, button, backHome } = content.submitted;

  return (
    <main id="content" className="submitted-page" tabIndex={-1}>
      <FocusOnLoadHeading className="submitted-title">{title}</FocusOnLoadHeading>
      <p className="submitted-body">{body}</p>
      <hr className="submitted-divider" />
      <Steps steps={content.howItWorks.steps} current={0} headingLevel="h2" />
      <div className="submitted-actions">
        <Button href="/submit">{button}</Button>
        <TextLink href="/">{backHome}</TextLink>
      </div>
    </main>
  );
}
