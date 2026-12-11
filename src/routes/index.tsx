import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, ArrowDown, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { ngobeMedia } from "@/lib/ngobe-media";
import { pageMeta } from "@/lib/site-meta";

export const Route = createFileRoute("/")({
  head: () => pageMeta("Ngobe Media | Sound. Vision. Unforgettable events.", "Sound, event screens, photography, videography and live streaming from Ngobe Media in Mbombela, South Africa.", ngobeMedia.heroPoster),
  component: Home,
});

function Home() {
  const video = useRef<HTMLVideoElement>(null);
  const awardsStageVideo = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) {
      video.current?.pause();
      awardsStageVideo.current?.pause();
    }
  }, []);
  return <main id="main">
    <section className="reel-hero">
      <video ref={video} className="reel-background" src={ngobeMedia.heroVideo} poster={ngobeMedia.heroPoster} autoPlay muted loop playsInline onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <div className="reel-shade" />
      <div className="site-container reel-copy">
        <p className="eyebrow">Mbombela · South Africa</p>
        <h1>Ngobe Media<span>Sound. Vision.<br /><em>Extraordinary.</em></span></h1>
        <p>Behind the scenes. At the heart of your event.</p>
        <Button asChild size="lg"><Link to="/contact">Let’s create something <ArrowUpRight /></Link></Button>
      </div>
      <div className="site-container reel-bottom"><span>EVENT PRODUCTION & CREATIVE MEDIA</span><a href="#our-world" aria-label="Explore Ngobe Media"><ArrowDown /></a><Button variant="ghost" size="icon" title={playing ? "Pause video" : "Play video"} aria-label={playing ? "Pause video" : "Play video"} onClick={() => { if (playing) video.current?.pause(); else void video.current?.play(); }}>{playing ? <Pause /> : <Play />}</Button></div>
    </section>
    <div className="capabilities-band"><span>Sound</span><span>Visuals</span><span>Photography</span><span>Videography</span><span>Live streaming</span></div>
    <section id="our-world" className="site-container home-intro"><div><p className="section-marker">01 / Our world</p><h2 className="section-title">Great events start<br /><em>behind the scenes.</em></h2></div><div className="home-intro-copy"><p>From the first sound check to the final moment on stage, Ngobe Media brings the technical and creative support that makes your event come alive.</p><p>Based in Mbombela, we bring sound, screens and storytelling together — with a hands-on team that cares about every detail.</p><Link className="text-link" to="/about">Meet Ngobe Media <ArrowUpRight /></Link></div></section>
    <section className="site-container home-services"><div className="section-heading-row"><div><p className="section-marker">02 / What we do</p><h2 className="section-title">One event. <em>Every angle.</em></h2></div><Link className="text-link" to="/services">Explore services <ArrowUpRight /></Link></div><div className="service-preview-grid">{["Event sound", "LED screens & visuals", "Stage production", "Photography", "Videography", "Live streaming"].map((name, i) => <div className="service-preview" key={name}><span>0{i + 1}</span><h3>{name}</h3></div>)}</div></section>
    <section className="site-container home-work"><div className="section-heading-row"><div><p className="section-marker">03 / Projects</p><h2 className="section-title">Made for <em>the moment.</em></h2></div><Link className="text-link" to="/work">See our work <ArrowUpRight /></Link></div><div className="home-work-images">
      <figure className="photo-figure"><div className="photo-frame"><img src={ngobeMedia.stageOverview} alt="Ngobe Media outdoor stage and LED screen setup" width="1280" height="845" loading="lazy" /></div><figcaption className="photo-caption"><h3>A stage built for the crowd</h3><p>Outdoor staging and LED screens bring the event into view.</p></figcaption></figure>
      <figure className="photo-figure"><div className="photo-frame"><img src={ngobeMedia.productionTeam} alt="Ngobe Media team at the production desk" width="715" height="477" loading="lazy" /></div><figcaption className="photo-caption"><h3>A focused production team</h3><p>Our crew coordinates the details from the production desk.</p></figcaption></figure>
      <figure className="photo-figure"><div className="photo-frame"><img src={ngobeMedia.gospelStage} alt="Live event stage with LED screens and colorful lighting" width="715" height="536" loading="lazy" /></div><figcaption className="photo-caption"><h3>Live event stage</h3><p>LED visuals and lighting create a focal point for the audience.</p></figcaption></figure>
      <figure className="photo-figure"><div className="photo-frame"><img src={ngobeMedia.eventBillboard} alt="Large event billboard beside a road at sunset" width="715" height="536" loading="lazy" /></div><figcaption className="photo-caption"><h3>Outdoor event promotion</h3><p>A large-format display brings the event announcement to the streets.</p></figcaption></figure>
      <figure className="photo-figure"><div className="photo-frame"><img src={ngobeMedia.summerblazeStage} alt="013 Summerblaze 2025 festival stage" width="715" height="536" loading="lazy" /></div><figcaption className="photo-caption"><h3>013 Summerblaze 2025</h3><p>A festival stage with LED screens, live performers and an illuminated runway.</p></figcaption></figure>
    </div></section>
    <section className="site-container award-stage-project" aria-labelledby="award-stage-title">
      <div className="award-stage-heading">
        <p className="section-marker">04 / Featured project</p>
        <h2 className="section-title" id="award-stage-title">13th Gospel Music Awards <em>Stage</em></h2>
      </div>
      <figure className="award-stage-figure">
        <div className="award-stage-video-frame">
          <video
            ref={awardsStageVideo}
            src={ngobeMedia.awardsStageVideo}
            poster={ngobeMedia.awardsStagePoster}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-labelledby="award-stage-title"
            tabIndex={-1}
          />
        </div>
        <figcaption className="award-stage-caption">Stage lighting and LED visuals from the 13th Gospel Music Awards.</figcaption>
      </figure>
    </section>
    <section className="closing-band"><div className="site-container"><h2>Have a moment<br />in mind? <em>Let’s make it.</em></h2><Button asChild size="lg"><Link to="/contact">Start a conversation <ArrowUpRight /></Link></Button></div></section>
  </main>;
}