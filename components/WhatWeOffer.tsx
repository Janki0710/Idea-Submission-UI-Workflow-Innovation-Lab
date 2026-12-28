import content from "@/content.json";
import { CapabilityCard } from "@/components/CapabilityCard";
import { TextLink } from "@/components/TextLink";

export function WhatWeOffer() {
  return (
    <section className="what-we-offer" id="what-we-offer" aria-labelledby="what-we-offer-heading">
      <div className="what-we-offer-rule">
        <h2 className="what-we-offer-eyebrow" id="what-we-offer-heading">
          {content.whatWeOffer.eyebrow}
        </h2>
        <TextLink href="#">{content.whatWeOffer.allServices}</TextLink>
      </div>
      <div className="capability-cards">
        {content.whatWeOffer.cards.map((card) => (
          <CapabilityCard
            key={card.title}
            title={card.title}
            body={card.body}
            icon={card.icon}
            iconWidth={card.iconWidth}
            iconHeight={card.iconHeight}
            href={"href" in card ? card.href : undefined}
          />
        ))}
      </div>
    </section>
  );
}
