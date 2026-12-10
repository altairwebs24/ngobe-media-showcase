import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PageIntro } from "@/components/site-shell";
import { Button } from "@/components/ui/button";
import { ngobeMedia } from "@/lib/ngobe-media";
import { pageMeta } from "@/lib/site-meta";
const services = [
  ["Event sound", "Clear sound for the voices, performances and moments at the heart of your event."],
  ["LED screens & visuals", "Event screens and visual displays that bring your content to the audience."],
  ["Stage production", "Technical and backstage support that brings the different parts of your production together."],
  ["Photography", "The people, details and highlights of your occasion, captured in still images."],
  ["Videography", "Event footage and stories that let you revisit the energy of the day."],
  ["Live streaming", "Share the live experience with guests and audiences who can’t be there in person."],
];
export const Route = createFileRoute("/services")({ head: () => pageMeta("Services | Ngobe Media Event Production", "Explore Ngobe Media’s sound, LED screens, stage production, photography, videography and live streaming services.", ngobeMedia.ledSetup), component: Services });
function Services() { return <main id="main"><PageIntro eyebrow="02 / Our services" title="Bring your event" accent="to life." description="Technical expertise meets creative media. Choose the support you need, or talk to us about bringing it all together." /><section className="site-container services-list">{services.map(([name, detail], i) => <article className="service-item" key={name}><span className="service-item-number">0{i+1}</span><div><h2>{name}</h2><p>{detail}</p></div></article>)}</section><section className="site-container services-feature"><figure className="photo-figure"><div className="services-feature-image photo-frame"><img src={ngobeMedia.ledSetup} alt="Outdoor stage fitted with Ngobe Media LED screens" width="1280" height="960" fetchPriority="high" /><div className="photo-overlay"><span className="photo-overlay-kicker">Visual production</span><h3 className="photo-overlay-title">Every screen in sync.</h3></div></div><figcaption className="photo-caption"><h3>Event visuals, ready for the audience</h3><p>LED screens help bring your programme and content into view.</p></figcaption></figure><div className="services-feature-copy"><p className="eyebrow">Built around your event</p><h2>From the first setup<br /><em>to the final applause.</em></h2><p>Tell us about your venue, audience and occasion. We’ll discuss the sound, visual and media support that fits your plans.</p><Button asChild size="lg"><Link to="/contact">Discuss your event <ArrowUpRight /></Link></Button></div></section></main>; }