import Button from "../../../components/Button";
import { Link, useParams } from "react-router-dom";
import { blogGuides } from "../../../config/blogGuides";
import SectionContainer from "../../../components/SectionContainer";
import usePageSetup from "../../../utils/usePageSetup";
import BlogMetadata from "../components/BlogMetadata";
export default function BlogDetail() {
 const { slug } = useParams();
 const article = blogGuides.find(guide => guide.slug === slug);
 usePageSetup(article ? article.title + " | Ignotec" : "Article not found | Ignotec");
 if (!article) return <main className="bg-slate-950 pt-40 pb-24 text-white"><meta name="robots" content="noindex" /><SectionContainer><h1 className="text-3xl">Article not found</h1><Link to="/insights/blogs" className="mt-6 inline-block underline">Browse all articles</Link></SectionContainer></main>;
 return <main>
 <BlogMetadata title={article.title + " | Ignotec"} description={article.excerpt} slug={slug} article={article} />
 <header className="bg-slate-950 pt-40 pb-16 text-white"><SectionContainer>
 <Link to="/insights/blogs" className="text-sm text-purple-200 hover:underline">All articles</Link>
 <p className="mt-8 text-sm uppercase tracking-wider text-purple-200">{article.topic} | Ignotec guide</p>
 <h1 className="mt-4 max-w-5xl text-3xl leading-tight font-semibold sm:text-4xl lg:text-5xl">{article.title}</h1>
 <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">{article.excerpt}</p>
 </SectionContainer></header>
 <SectionContainer className="py-14 lg:py-20"><article className="mx-auto max-w-3xl text-slate-700">
 <p className="text-lg leading-8">{article.intro}</p>
 {article.sections.map(section => <section key={section.heading} className="mt-10"><h2 className="text-2xl font-semibold text-slate-950">{section.heading}</h2>{section.paragraphs.map(paragraph => <p key={paragraph} className="mt-4 leading-8">{paragraph}</p>)}</section>)}
 <section className="mt-10 rounded-2xl bg-gray-50 p-6"><h2 className="text-2xl font-semibold text-slate-950">Practical next steps</h2><ul className="mt-4 list-disc space-y-3 pl-5">{article.checklist.map(item => <li key={item}>{item}</li>)}</ul></section>
 <section className="mt-10"><h2 className="text-2xl font-semibold text-slate-950">Frequently asked questions</h2>{article.faqs.map(faq => <div key={faq.question} className="mt-6"><h3 className="text-lg font-semibold text-slate-950">{faq.question}</h3><p className="mt-2 leading-8">{faq.answer}</p></div>)}</section>
 {article.sources.length > 0 && <section className="mt-10"><h2 className="text-xl font-semibold text-slate-950">Further reading</h2><ul className="mt-4 space-y-3">{article.sources.map((source,index) => <li key={source}><a href={source} target="_blank" rel="noopener noreferrer" className="text-purple-700 underline">Google Search documentation {index + 1}</a></li>)}</ul></section>}
 <aside className="mt-12 border-t border-slate-200 pt-8"><h2 className="text-2xl font-semibold text-slate-950">Build your next step with Ignotec</h2><p className="mt-3 leading-7">Discuss your software, search, commerce or automation goals with our team.</p><Button to="/contact" variant="outline" className="mt-5">Contact Ignotec</Button></aside>
 </article></SectionContainer>
 </main>;
}
