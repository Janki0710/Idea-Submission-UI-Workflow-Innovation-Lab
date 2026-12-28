import { TextLink } from "@/components/TextLink";

type ProjectCardProps = {
  title: string;
  body: string;
  tags: string[];
  image: string;
  alt: string;
  linkLabel: string;
  href: string;
};

export function ProjectCard({ title, body, tags, image, alt, linkLabel, href }: ProjectCardProps) {
  return (
    <article className="project-card">
      <img className="project-card-image" src={image} width={1536} height={1024} alt={alt} />
      <div className="project-card-tags">
        {tags.map((tag) => (
          <span className="project-tag" key={tag}>
            {tag}
          </span>
        ))}
      </div>
      <h3 className="project-card-title">{title}</h3>
      <p className="project-card-body">{body}</p>
      <TextLink href={href}>{linkLabel}</TextLink>
    </article>
  );
}
