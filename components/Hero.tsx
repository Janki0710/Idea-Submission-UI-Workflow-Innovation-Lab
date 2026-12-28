import content from "@/content.json";
import { Button } from "@/components/Button";
import { TextLink } from "@/components/TextLink";

export function Hero() {
  return (
    <section className="home-hero" aria-labelledby="hero-title">
      <div className="home-hero-photo">
        <img src="/images/hero-nurse.jpg" alt="A nurse at work (AI generated image)." />
      </div>
      <div className="home-hero-fade-left" />
      <div className="home-hero-fade-top" />
      <div className="home-hero-fade-bottom" />
      <div className="home-hero-copy">
        <h1 className="home-hero-title" id="hero-title">
          <span className="hero-title-desktop" aria-hidden="true">
            Designing Better Care
            <br />
            with the People
            <br />
            Who Give It.
          </span>
          <span className="hero-title-tablet" aria-hidden="true">
            Designing Better Care
            <br />
            with the People
            <br />
            Who Give It.
          </span>
          <span className="hero-title-phone" aria-hidden="true">
            Designing
            <br />
            Better Care
            <br />
            with the People
            <br />
            Who Give It.
          </span>
          <span className="visually-hidden">{content.hero.title}</span>
        </h1>
        <p className="home-hero-body">{content.hero.body}</p>
        <div className="home-hero-ctas">
          <Button href="/submit">Submit an idea</Button>
          <TextLink href="/#what-we-offer">See what we offer</TextLink>
        </div>
      </div>
    </section>
  );
}
