import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { LabSites } from "@/components/LabSites";
import { WhatWeOffer } from "@/components/WhatWeOffer";
import { WhereWeAre } from "@/components/WhereWeAre";
import { WhoWeAre } from "@/components/WhoWeAre";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <LabSites />
      <WhoWeAre />
      <WhatWeOffer />
      <HowItWorks />
      <WhereWeAre />
    </main>
  );
}
