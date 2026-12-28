import { GetStarted } from "@/components/GetStarted";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { LabSites } from "@/components/LabSites";
import { Projects } from "@/components/Projects";
import { WhatWeOffer } from "@/components/WhatWeOffer";
import { WhereWeAre } from "@/components/WhereWeAre";
import { WhoWeAre } from "@/components/WhoWeAre";

export default function HomePage() {
  return (
    <main id="content" tabIndex={-1}>
      <Hero />
      <LabSites />
      <WhoWeAre />
      <WhatWeOffer />
      <HowItWorks />
      <WhereWeAre />
      <Projects />
      <GetStarted />
    </main>
  );
}
