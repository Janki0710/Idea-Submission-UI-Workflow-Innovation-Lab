import content from "@/content.json";
import { TextLink } from "@/components/TextLink";

export default function NotFound() {
  return (
    <main id="content" className="submitted-page" tabIndex={-1}>
      <h1 className="submitted-title">{content.notFound}</h1>
      <TextLink href="/">{content.submitted.backHome}</TextLink>
    </main>
  );
}
