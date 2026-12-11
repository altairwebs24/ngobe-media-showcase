import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PageIntro } from "@/components/site-shell";
import { Button } from "@/components/ui/button";
import { ngobeMedia } from "@/lib/ngobe-media";
import { pageMeta } from "@/lib/site-meta";
export const Route = createFileRoute("/about")({ head: () => pageMeta("About Ngobe Media | The people behind the production", "Meet Ngobe Media and its owner and CEO, Mr Sandile Ngobe, alongside the Mbombela-based team supporting events.", ngobeMedia.ownerPortrait), component: About });
function About() {
  return (
    <main id="main">
      <PageIntro eyebrow="01 / About Ngobe Media" title="Behind every moment," accent="a dedicated team." description="We’re the people behind the sound, the screens and the stories — bringing your event together from backstage to centre stage." />
      <section className="site-container about-feature">
        <div className="about-feature-copy">
          <h2 className="section-title">Local roots.<br /><em>A bigger vision.</em></h2>
          <p>Ngobe Media is based in Mbombela, South Africa. We provide technical and backstage support, alongside photography, videography and live streaming for events.</p>
          <p>Our work brings together the practical details of production and the creative energy of media. Whether we’re setting up a stage, running an event screen or capturing the occasion, we focus on the moments that matter.</p>
          <Button asChild><Link to="/services">What we do <ArrowUpRight /></Link></Button>
        </div>
        <figure className="photo-figure">
          <div className="about-founder-image photo-frame">
            <img src={ngobeMedia.ownerPortrait} alt="Portrait of Mr Sandile Ngobe, owner and CEO of Ngobe Media" width="937" height="1056" fetchPriority="high" />
          </div>
          <figcaption className="photo-caption">
            <h3>Mr Sandile Ngobe</h3>
            <p>Owner and CEO, leading the Ngobe Media team.</p>
          </figcaption>
        </figure>
      </section>
      <section className="site-container about-details">
        <div className="about-detail"><h2>Technical support</h2><p>Sound, visuals and stage production, brought together for your event.</p></div>
        <div className="about-detail"><h2>Creative storytelling</h2><p>Photography and videography that keep the occasion alive long after it ends.</p></div>
        <div className="about-detail"><h2>Connected experiences</h2><p>Live streaming that brings people into the moment, wherever they are.</p></div>
      </section>
      <section className="closing-band"><div className="site-container"><h2>Your event.<br /><em>Our next collaboration.</em></h2><Button asChild size="lg"><Link to="/contact">Let’s talk <ArrowUpRight /></Link></Button></div></section>
    </main>
  );
}