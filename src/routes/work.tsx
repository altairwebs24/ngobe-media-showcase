import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PageIntro } from "@/components/site-shell";
import { Button } from "@/components/ui/button";
import { ngobeMedia } from "@/lib/ngobe-media";
import { pageMeta } from "@/lib/site-meta";

export const Route = createFileRoute("/work")({
  head: () => pageMeta("Our Work | Ngobe Media in Action", "A look at Ngobe Media’s event screens, stage setups and production team in action.", ngobeMedia.eventScreen),
  component: Work,
});

const projects = [
  { src: ngobeMedia.stageOverview, alt: "Outdoor stage and event screens", title: "A complete outdoor setup", description: "Stage, sound and LED screens brought together for the crowd." },
  { src: ngobeMedia.productionTeam, alt: "Team working at the event production desk", title: "Production from the desk", description: "The team coordinates cues and technical details backstage." },
  { src: ngobeMedia.auditorium, alt: "Auditorium prepared for an event", title: "The room before the moment", description: "An auditorium prepared for a special occasion." },
  { src: ngobeMedia.ledSetup, alt: "LED screens displaying a test pattern", title: "Visuals checked and ready", description: "LED displays tested ahead of the live event." },
  { src: ngobeMedia.stageWide, alt: "Full outdoor stage setup", title: "The full stage in view", description: "A wide look at the outdoor stage and screen setup." },
  { src: ngobeMedia.gospelStage, alt: "Live event stage with LED screens and colorful lighting", title: "Live event stage", description: "LED visuals and lighting create a focal point for the audience." },
  { src: ngobeMedia.eventBillboard, alt: "Large event billboard beside a road at sunset", title: "Outdoor event promotion", description: "A large-format display brings the event announcement to the streets." },
  { src: ngobeMedia.summerblazeStage, alt: "013 Summerblaze 2025 festival stage", title: "013 Summerblaze 2025", description: "A festival stage with LED screens, live performers and an illuminated runway." },
];

function Work() {
  return (
    <main id="main">
      <PageIntro eyebrow="03 / Selected work" title="Real events." accent="Real energy." description="A glimpse into our world: the stages we help build, the screens we bring to life and the team behind it all." />
      <section className="site-container work-spotlight">
        <figure className="photo-figure">
          <div className="work-feature-image photo-frame">
            <img src={ngobeMedia.eventScreen} alt="LED display for the Mister Mpumalanga grand coronation" width="715" height="477" fetchPriority="high" />
            <div className="photo-overlay"><span className="photo-overlay-kicker">In the spotlight</span><h3 className="photo-overlay-title">The night takes the stage.</h3></div>
          </div>
          <figcaption className="photo-caption"><h3>Mister Mpumalanga Grand Coronation</h3><p>Event visuals at the Mbombela Civic Centre.</p></figcaption>
        </figure>
        <div className="work-spotlight-copy">
          <p className="eyebrow">In the spotlight</p>
          <h2>Mister Mpumalanga<br /><em>Grand Coronation.</em></h2>
          <p>A stage ready for its big moment. Event visuals and screens at the Mbombela Civic Centre, captured in our production portfolio.</p>
          <div className="work-event-facts"><span>Event visuals</span><span>Mbombela Civic Centre</span></div>
        </div>
      </section>
      <section className="site-container work-gallery" aria-label="Production portfolio">
        {projects.map((project) => (
          <figure key={project.src} className="work-gallery-image photo-figure">
            <div className="photo-frame"><img src={project.src} alt={project.alt} width="715" height="536" loading="lazy" /></div>
            <figcaption className="photo-caption"><h3>{project.title}</h3><p>{project.description}</p></figcaption>
          </figure>
        ))}
      </section>
      <section className="closing-band"><div className="site-container"><h2>Next in the spotlight?<br /><em>Your event.</em></h2><Button asChild size="lg"><Link to="/contact">Let’s make it happen <ArrowUpRight /></Link></Button></div></section>
    </main>
  );
}