import content from "@/content.json";
import { ProjectCard } from "@/components/ProjectCard";
import { TextLink } from "@/components/TextLink";

export function Projects() {
  return (
    <section className="projects" id="projects" aria-labelledby="projects-heading">
      <div className="projects-rule">
        <h2 className="projects-eyebrow" id="projects-heading">
          {content.projects.eyebrow}
        </h2>
        <TextLink href="#">{content.projects.seeAll}</TextLink>
      </div>
      <div className="project-cards">
        {content.projects.cards.map((card) => (
          <ProjectCard
            key={card.title}
            title={card.title}
            body={card.body}
            tags={card.tags}
            image={card.image}
            alt={card.alt}
            linkLabel={content.projects.readCaseStudy}
            href="#"
          />
        ))}
      </div>
    </section>
  );
}
