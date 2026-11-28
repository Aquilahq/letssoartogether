import { Link, useParams } from "react-router-dom";
import { audiences } from "@/components/AudiencePaths";
import Seo from "@/components/Seo";
import Footer from "@/components/Footer";
import NotFound from "./NotFound";
export default function AudienceLanding() {
 const {slug} = useParams();
 const a = audiences.find(x => x.slug === slug);
 if (!a) return <NotFound />;
 return <div className="site-shell min-h-screen bg-background text-foreground"><Seo title={a.title + " | Let's Soar Together"} description={a.description} path={"/solutions/" + a.slug}/><header className="container mx-auto flex flex-wrap items-center justify-between gap-4 px-6 py-8 md:px-12"><Link to="/" className="font-display text-lg font-bold">LET'S SOAR TOGETHER™</Link><a href="/#who-we-serve" className="font-semibold text-primary">Who we serve</a></header><main className="container mx-auto max-w-4xl px-6 pb-20 pt-10"><a.icon className="mb-6 h-12 w-12 text-primary"/><p className="eyebrow">Solutions for your organization</p><h1 className="mt-3 font-display text-5xl font-bold">{a.title}</h1><p className="mt-6 text-xl text-muted-foreground">{a.description}</p><div className="mt-10 grid gap-4 sm:grid-cols-2">{a.needs.map(n => <article key={n} className="rounded-2xl border border-border bg-card p-6 font-semibold">{n}</article>)}</div><div className="mt-10 flex flex-wrap gap-4"><Link to={"/work-with-aquila?service="+encodeURIComponent(a.title)} className="rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground">Request a proposal</Link><Link to="/soar-as-you-go" className="rounded-full border border-border px-6 py-3 font-semibold">Explore SOAR As You Go</Link><a href="/#services" className="rounded-full border border-border px-6 py-3 font-semibold">All services</a></div><div className="mt-12"><h2 className="font-display text-2xl font-bold">Other organizations we serve</h2><div className="mt-4 flex flex-wrap gap-4">{audiences.filter(x=>x.slug!==slug).map(x=><Link key={x.slug} to={x.slug==="government"?"/government-contracting":"/solutions/"+x.slug} className="text-primary underline">{x.title}</Link>)}</div></div></main><Footer/></div>;
}
