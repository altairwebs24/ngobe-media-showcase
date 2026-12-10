import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { ArrowUpRight, Phone, Mail, MapPin, MessageCircle, Check } from "lucide-react";
import { PageIntro } from "@/components/site-shell";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { ngobeMedia } from "@/lib/ngobe-media";
import { pageMeta } from "@/lib/site-meta";
export const Route = createFileRoute("/contact")({ head: () => pageMeta("Contact Ngobe Media | Let’s plan your event", "Speak to Ngobe Media about your next event. Call 079 372 7041 or visit 50 Brown Street, Mbombela.", ngobeMedia.stageWide), component: Contact });
function Contact() {
  const [status, setStatus] = useState<"idle"|"sending"|"sent"|"error">("idle");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (key: string) => String(data.get(key) ?? "").trim();
    setStatus("sending");
    try {
      const { error } = await supabase.from("contact_submissions").insert({name:value("name"), email:value("email"), phone:value("phone") || null, service:value("service") || null, event_date:value("event_date") || null, message:value("message")});
      if (error) throw error;
      setStatus("sent"); form.reset();
    } catch { setStatus("error"); }
  }
  return <main id="main"><PageIntro eyebrow="04 / Get in touch" title="Your next big moment" accent="starts here." description="Tell us what you’re planning. We’d love to hear about your event and how we can be part of it." /><section className="site-container contact-layout"><div className="contact-details"><h2>Let’s connect.</h2><div className="contact-details-list"><a className="contact-detail" href="tel:+27793727041"><Phone /><div><strong>Call us</strong><span>079 372 7041</span></div></a><a className="contact-detail" href="mailto:ngobemedia@gmail.com"><Mail /><div><strong>Email us</strong><span>ngobemedia@gmail.com</span></div></a><a className="contact-detail" href="https://wa.me/27793727041" target="_blank" rel="noreferrer"><MessageCircle /><div><strong>WhatsApp</strong><span>Start a conversation <ArrowUpRight className="inline size-4" /></span></div></a><a className="contact-detail" href="https://www.google.com/maps/search/?api=1&query=50+Brown+Street+Sonheuwel+Central+Mbombela+1200" target="_blank" rel="noreferrer"><MapPin /><div><strong>Find us</strong><span>50 Brown Street, Sonheuwel Central<br />Mbombela, South Africa, 1200</span></div></a></div><div className="contact-photo"><img src={ngobeMedia.stageWide} alt="Ngobe Media stage ready for an outdoor event" width="1280" height="960" fetchPriority="high" /></div></div><form className="contact-form" onSubmit={submit}><h2>Tell us about your event.</h2><p>Big ideas or early plans — we’re ready to listen.</p>{status === "sent" ? <div className="enquiry-success" role="status"><Check /><h3>Enquiry received.</h3><p>Thank you for getting in touch with Ngobe Media.</p><Button type="button" variant="outline" onClick={() => setStatus("idle")}>Send another enquiry</Button></div> : <><div className="contact-form-fields"><label className="form-field">Your name<input name="name" autoComplete="name" required maxLength={120} /></label><label className="form-field">Email address<input type="email" name="email" autoComplete="email" required maxLength={200} /></label><label className="form-field">Phone number<input type="tel" name="phone" autoComplete="tel" maxLength={40} /></label><label className="form-field">Event date<input type="date" name="event_date" /></label><label className="form-field form-field-wide">Service of interest<select name="service" defaultValue=""><option value="">Select a service</option>{["Event sound","LED screens & visuals","Stage production","Photography","Videography","Live streaming","Multiple services"].map(s => <option key={s}>{s}</option>)}</select></label><label className="form-field form-field-wide">Your message<textarea name="message" required maxLength={2000} /></label><div className="form-field-wide"><Button type="submit" size="lg" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send enquiry"}<ArrowUpRight /></Button></div></div>{status === "error" ? <p className="mt-4 text-destructive" role="alert">Your enquiry couldn’t be sent. Please try again or call us.</p> : null}</>}</form></section></main>;
}