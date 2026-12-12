export function blogDescription(article) {
    const text = article.excerpt.trim();
    if (text.length <= 160) return text;
    return `${text.slice(0, 157).replace(/\s+\S*$/, "")}...`;
}

export function blogWordCount(article) {
    return [article.intro, ...article.sections.flatMap((section) => [section.heading, ...section.paragraphs]),
        ...article.checklist, ...article.faqs.flatMap((faq) => [faq.question, faq.answer])]
        .join(" ").trim().split(/\s+/).length;
}

export function blogSchema(article, origin) {
    const base = new URL(origin).origin;
    return {
        "@context": "https://schema.org", "@type": "BlogPosting",
        headline: article.title, description: blogDescription(article),
        mainEntityOfPage: `${base}/insights/blogs/${article.slug}`,
        image: [`${base}${article.image}`],
        author: { "@type": "Organization", name: "Ignotec", url: base },
        publisher: { "@type": "Organization", name: "Ignotec", url: base },
        keywords: article.keywords.join(", "), wordCount: blogWordCount(article),
        ...(article.kind === "brief" ? {
            genre: "Editorial summary",
            isBasedOn: {
                "@type": "Article", name: article.title, url: article.sourceUrl,
                datePublished: article.sourcePublishedAt,
                publisher: { "@type": "Organization", name: article.sourceName },
            },
        } : {}),
    };
}
