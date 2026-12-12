import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Clock3 } from "lucide-react";
import Button from "../../../components/Button";
import SectionContainer from "../../../components/SectionContainer";
import { blogPath } from "../../../config/blogArticles";
import BlogMetadata from "../components/BlogMetadata";
import BlogCard from "../components/BlogCard";
import useBlogDetail from "./index.function";

export default function BlogDetail() {
    const { article, slug, relatedGuide, related, readingMinutes } = useBlogDetail();
    if (!article) return <main className="min-h-[60vh] bg-slate-950 pt-40 pb-24 text-white">
        <meta name="robots" content="noindex" />
        <SectionContainer><h1 className="text-3xl">Article not found</h1><Link to="/insights/blogs" className="mt-6 inline-block underline">Browse all articles</Link></SectionContainer>
    </main>;

    return <main className="bg-white">
        <BlogMetadata title={`${article.title} | Ignotec`} description={article.excerpt} slug={slug} article={article} />
        <header className="bg-slate-950 pt-32 pb-20 text-white md:pt-40 lg:pb-28">
            <SectionContainer>
                <Link to="/insights/blogs" className="inline-flex items-center gap-2 text-sm text-purple-200 hover:underline"><ArrowLeft aria-hidden="true" className="size-4" />All articles</Link>
                <div className="mt-8 flex flex-wrap items-center gap-3 text-xs uppercase tracking-wider text-purple-200"><span>{article.topic}</span><span aria-hidden="true">/</span><span>{article.kind === "brief" ? "Industry brief" : "Ignotec guide"}</span></div>
                <h1 className="mt-4 max-w-5xl text-3xl leading-tight font-semibold sm:text-4xl lg:text-5xl">{article.title}</h1>
                <p className="mt-6 inline-flex items-center gap-2 text-sm text-slate-300"><Clock3 aria-hidden="true" className="size-4" />{readingMinutes} min read</p>
            </SectionContainer>
        </header>
        <SectionContainer className="relative -mt-10 pb-14 lg:-mt-14 lg:pb-20">
            <figure className="mx-auto max-w-5xl">
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-lg">
                    <img src={article.image} alt={article.imageAlt} width="1200" height="750" fetchPriority="high" decoding="async" className={`max-h-[38rem] w-full aspect-[16/10] ${article.kind === "brief" ? "object-contain" : "object-cover"}`} />
                </div>
                <figcaption className="mt-3 text-right text-xs text-slate-500">Image: {article.imageCredit}</figcaption>
            </figure>
            <article className="mx-auto mt-10 max-w-3xl text-slate-700 lg:mt-14">
                {article.kind === "brief" && <aside aria-label="Source attribution" className="mb-8 rounded-xl border border-purple-100 bg-purple-50 p-5 text-sm leading-6 text-slate-600">
                    <p className="font-semibold text-slate-950">Ignotec editorial summary</p>
                    <p className="mt-1">Source: {article.sourceName}. Original publication: <time dateTime={article.sourcePublishedAt}>{article.sourcePublishedAt}</time>.</p>
                    <p className="mt-2">A source-based overview with Ignotec's practical perspective.</p>
                </aside>}
                <h2 className="mb-4 text-2xl font-semibold text-slate-950">{article.kind === "brief" ? "Article overview" : "The starting point"}</h2>
                <p className="text-lg leading-8">{article.intro}</p>
                {article.sections.map((section) => <section key={section.heading} className="mt-10"><h2 className="text-2xl font-semibold text-slate-950">{section.heading}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph} className="mt-4 leading-8">{paragraph}</p>)}</section>)}
                {article.checklist.length > 0 && <section className="mt-10 rounded-2xl bg-gray-50 p-6"><h2 className="text-2xl font-semibold text-slate-950">Practical next steps</h2><ul className="mt-4 list-disc space-y-3 pl-5">{article.checklist.map((item) => <li key={item}>{item}</li>)}</ul></section>}
                {article.faqs.length > 0 && <section className="mt-10"><h2 className="text-2xl font-semibold text-slate-950">Frequently asked questions</h2>{article.faqs.map((faq) => <div key={faq.question} className="mt-6"><h3 className="text-lg font-semibold text-slate-950">{faq.question}</h3><p className="mt-2 leading-8">{faq.answer}</p></div>)}</section>}
                {relatedGuide && <section className="mt-10 rounded-2xl border border-slate-200 p-6"><p className="text-xs font-semibold uppercase tracking-wider text-purple-700">Go deeper with Ignotec</p><h2 className="mt-3 text-xl font-semibold text-slate-950">{relatedGuide.title}</h2><p className="mt-3 leading-7">{relatedGuide.excerpt}</p><Link to={blogPath(relatedGuide)} className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-purple-700 hover:underline">Read the full guide<ArrowRight aria-hidden="true" className="size-4" /></Link></section>}
                {article.sources.length > 0 && <section className="mt-10"><h2 className="text-xl font-semibold text-slate-950">Further reading</h2><ul className="mt-4 space-y-3">{article.sources.map((source, index) => <li key={source}><a href={source} target="_blank" rel="noopener noreferrer" className="text-purple-700 underline">Google Search documentation {index + 1}</a></li>)}</ul></section>}
                <aside className="mt-12 border-t border-slate-200 pt-8"><h2 className="text-2xl font-semibold text-slate-950">Build your next step with Ignotec</h2><p className="mt-3 leading-7">Discuss your software, search, commerce or automation goals with our team.</p><Button to="/contact" variant="outline" className="mt-5">Contact Ignotec</Button></aside>
            </article>
            {related.length > 0 && <section aria-label="Related guides" className="mt-20 border-t border-slate-200 pt-12"><h2 className="mb-8 text-2xl font-semibold text-slate-950">Related guides</h2><div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">{related.map((post) => <BlogCard key={post.id} post={post} />)}</div></section>}
        </SectionContainer>
    </main>;
}
