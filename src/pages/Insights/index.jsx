import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, Search } from "lucide-react";
import SectionContainer from "../../components/SectionContainer";
import { getInsightPage, insightEntries, insightMenuGroups } from "../../config/insightPages";
import { insightEntryGroups, entryCard } from "../../config/insightEntries";
import useServicePage from "../Services/index.function";
import ServiceContactCTA from "../Services/components/ServiceContactCTA";
import InsightCard from "./components/InsightCard";
import InsightsMetadata from "./components/InsightsMetadata";
import "../Services/services.css";
import "./insights.css";

function InsightDirectory({ currentPath }) {
    return <nav className="insight-directory" aria-label="Explore Insights">{insightMenuGroups.map((group) => <div key={group.title}><h2>{group.title}</h2>{group.items.map(([label, path]) => <Link key={path} to={path} aria-current={currentPath === path ? "page" : undefined}>{label}<ArrowRight size={17} aria-hidden="true" /></Link>)}</div>)}</nav>;
}
function InsightCollection({ page }) {
    const [query, setQuery] = useState("");
    const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
    const cards = page.cards.filter((card) => words.every((word) => `${card.title} ${card.description} ${card.type}`.toLowerCase().includes(word)));
    return <>
        <section className="insight-library"><SectionContainer>
            {page.isOverview && <InsightDirectory currentPath={page.path} />}
            <div className="insight-library-heading"><div><p className="insight-eyebrow">{page.isOverview ? "Start exploring" : "Explore the collection"}</p><h2>{page.isOverview ? "Ideas worth taking further." : page.name}</h2></div>
                <label className="insight-filter"><Search size={19} aria-hidden="true" /><span className="sr-only">Search this collection</span><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search this collection…" /></label>
            </div>
            {page.notice && <p className="insight-notice">{page.notice}</p>}
            <p className="insight-result-count" aria-live="polite">{cards.length} {cards.length === 1 ? "resource" : "resources"}{words.length ? " found" : " to explore"}</p>
            <div className="insight-grid">{cards.map((card) => <InsightCard key={card.id} card={card} />)}</div>
            {!cards.length && <div className="insight-empty"><h3>No matching resources.</h3><p>Try another topic or clear your search to explore the collection.</p><button onClick={() => setQuery("")}>Clear search</button></div>}
        </SectionContainer></section>
        {!page.isOverview && <section className="insight-explore"><SectionContainer><InsightDirectory currentPath={page.path} /></SectionContainer></section>}
    </>;
}
function InsightArticle({ page }) {
    const group = insightEntryGroups[page.category];
    const related = insightEntries.filter((entry) => entry.category === page.category && entry.path !== page.path);
    return <>
        <section className="insight-article"><SectionContainer><div className="insight-article-layout">
            <article><img className="insight-article-image" src={page.introImage} alt={page.imageAlt} width="1600" height="1000" fetchPriority="high" />
                {page.notice && <p className="insight-notice">{page.notice}</p>}
                {page.updatedAt && <p className="insight-date">Website note updated <time dateTime={page.updatedAt}>{new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(page.updatedAt))}</time></p>}
                {page.sections.map((section, index) => <section className="insight-article-section" key={section.heading} id={`section-${index + 1}`}><h2>{section.heading}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</section>)}
                <section className="insight-takeaways"><h2>Key takeaways</h2><ul>{page.takeaways.map((item) => <li key={item}>{item}</li>)}</ul></section>
            </article>
            <aside className="insight-aside"><p className="insight-eyebrow">In this resource</p><nav aria-label="On this page">{page.sections.map((section, index) => <a key={section.heading} href={`#section-${index + 1}`}>{section.heading}</a>)}</nav><div className="insight-aside-cta"><h2>Put the ideas into context.</h2><p>Discuss your needs, constraints and next steps with Ignotec.</p><Link to={page.relatedService}>{page.actionLabel}<ArrowRight size={17} aria-hidden="true" /></Link></div><Link className="insight-back" to={group.path}>Back to {group.label}</Link></aside>
        </div></SectionContainer></section>
        <section className="insight-related"><SectionContainer><p className="insight-eyebrow">Continue exploring</p><h2>More from {group.label}</h2><div className="insight-grid">{related.map((entry) => <InsightCard key={entry.slug} card={entryCard(entry)} />)}</div></SectionContainer></section>
    </>;
}
function InsightsContent({ page }) {
    const { pageRef } = useServicePage(page);
    const group = page.isEntry ? insightEntryGroups[page.category] : null;
    return <main ref={pageRef} className={`service-page insights-page ${page.isEntry ? "insight-entry-page" : ""}`}>
        <InsightsMetadata page={page} />
        <section className="insight-hero" style={{ backgroundImage: "linear-gradient(90deg,rgba(10,12,29,.95),rgba(10,12,29,.45)),url('/images/services/hero-ribbons.webp')" }}><SectionContainer>
            <nav className="insight-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><span aria-hidden="true">/</span>{page.path === "/insights" ? <span>Insights</span> : <><Link to="/insights">Insights</Link><span aria-hidden="true">/</span>{group ? <><Link to={group.path}>{group.label}</Link><span aria-hidden="true">/</span><span aria-current="page">{page.type}</span></> : <span aria-current="page">{page.name}</span>}</>}</nav>
            <p className="insight-eyebrow">{page.eyebrow || page.type}</p><h1>{page.heading || page.name}</h1><p className="insight-hero-summary">{page.summary}</p>
        </SectionContainer></section>
        {page.isEntry ? <InsightArticle page={page} /> : <InsightCollection page={page} />}
        <ServiceContactCTA />
    </main>;
}
export default function Insights() {
    const { pathname } = useLocation();
    const page = getInsightPage(pathname);
    if (!page) return <main className="min-h-[60vh] bg-slate-950 pt-40 pb-20 text-white"><title>Insight not found | Ignotec</title><meta name="robots" content="noindex" /><SectionContainer><h1 className="text-3xl">We couldn't find that resource.</h1><Link className="mt-6 inline-block underline" to="/insights">Explore Insights</Link></SectionContainer></main>;
    return <InsightsContent key={page.path} page={page} />;
}
