import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { services } from "@/components/Services";
import Seo from "@/components/Seo";
import Footer from "@/components/Footer";
import ServiceQuestionnaire from "@/components/ServiceQuestionnaire";
import NotFound from "./NotFound";

const ServiceLanding = () => {
  const { slug } = useParams();
  const service = services.find(s => s.slug === slug);
  const [open, setOpen] = useState(false);
  if (!service) return <NotFound />;
  return <div className="site-shell min-h-screen bg-background text-foreground">
    <Seo title={service.title + " | Let's Soar Together"} description={service.description} path={"/services/" + service.slug} />
    <header className="container mx-auto flex flex-wrap items-center justify-between gap-4 px-6 py-8 md:px-12">
      <Link to="/" className="font-display text-lg font-bold">LET'S SOAR TOGETHER™</Link>
      <a href="/#services" className="text-sm font-semibold text-primary">All services</a>
    </header>
    <main className="container mx-auto max-w-4xl px-6 pb-20 pt-12 md:px-12">
      <service.icon className="mb-6 h-12 w-12 text-primary" />
      <p className="eyebrow">Aquila services</p>
      <h1 className="mt-3 font-display text-5xl font-bold">{service.title}</h1>
      <p className="mt-6 text-xl leading-relaxed text-muted-foreground">{service.description}</p>
      <section className="mt-10 rounded-2xl border border-border bg-card p-8">
        <h2 className="font-display text-2xl font-bold">Tell us about your project</h2>
        <p className="mt-3 text-muted-foreground">Request a proposal tailored to your goals, scope and budget.</p>
        <ul className="mt-5 list-disc space-y-3 pl-5">{service.questions.map(q => <li key={q}>{q}</li>)}</ul>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link to={"/work-with-aquila?service=" + encodeURIComponent(service.title)} className="rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground">Request a quote</Link>
          <button onClick={() => setOpen(true)} className="rounded-full border border-border px-6 py-3 font-semibold">Open questionnaire</button>
        </div>
      </section>
      <section className="mt-12"><h2 className="font-display text-2xl font-bold">Explore other services</h2><div className="mt-4 flex flex-wrap gap-4">{services.filter(s => s.slug !== slug).map(s => <Link key={s.slug} to={"/services/" + s.slug} className="text-primary underline">{s.title}</Link>)}<Link to="/soar-as-you-go" className="text-primary underline">SOAR As You Go</Link><Link to="/government-contracting" className="text-primary underline">Government & RFPs</Link></div></section>
    </main>
    <Footer />
    {open && <ServiceQuestionnaire service={service} onClose={() => setOpen(false)} />}
  </div>;
};
export default ServiceLanding;
