import SectionContainer from "../../../components/SectionContainer";

export default function ServiceStories({ page }) {
    const stories = [
        { title: page.introTitle, description: page.introText, image: page.introImage, alt: page.introAlt },
        { title: page.storyTitle, description: page.storyText, image: page.storyImage, alt: page.storyAlt },
    ];
    return <section aria-label="How we help" className="bg-white pb-14 lg:pb-24"><SectionContainer>
        {stories.map((story, index) => <div key={story.title} className="grid items-center gap-8 md:grid-cols-2 md:gap-0">
            <div data-service-reveal className={`py-4 md:py-10 ${index === 0 ? "md:pr-12 lg:pr-24" : "md:order-2 md:pl-12 lg:pl-24"}`}>
                <h2 className="text-2xl leading-[1.25] font-normal tracking-tight text-[#34343a] sm:text-3xl lg:text-[2.5rem]">{story.title}</h2>
                <p className="mt-5 max-w-xl text-sm leading-7 text-slate-600 lg:text-base lg:leading-8">{story.description}</p>
            </div>
            <div data-service-reveal className={`overflow-hidden ${index === 0 ? "mb-8 md:mb-0" : "md:order-1"}`}>
                <img src={story.image} alt={story.alt} width="1000" height="950" loading="lazy" decoding="async" className="aspect-[1.08] w-full object-cover transition-transform duration-700 hover:scale-[1.025] motion-reduce:transform-none motion-reduce:transition-none" />
            </div>
        </div>)}
    </SectionContainer></section>;
}
