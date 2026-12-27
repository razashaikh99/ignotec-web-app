import { Link, useParams } from "react-router-dom";
import SectionContainer from "../../components/SectionContainer";
import { getStartupPage, getStartupInsights, startupOverview, startupPages, startupLabels } from "../../config/startupPages";
import { startupMenuGroups } from "../../config/startupMenu";
import ServiceHero from "../Services/components/ServiceHero";
import ServiceStories from "../Services/components/ServiceStories";
import ServiceOfferings from "../Services/components/ServiceOfferings";
import ServiceStatement from "../Services/components/ServiceStatement";
import ServiceTechnologies from "../Services/components/ServiceTechnologies";
import ServiceFeaturedInsights from "../Services/components/ServiceFeaturedInsights";
import ServiceInsights from "../Services/components/ServiceInsights";
import ServiceContactCTA from "../Services/components/ServiceContactCTA";
import useServicePage from "../Services/index.function";
import CategoryDirectory from "../DigitalAssets/components/DigitalAssetDirectory";
import CategoryProcess from "../DigitalAssets/components/DigitalAssetProcess";
import CategoryQuestions from "../DigitalAssets/components/DigitalAssetQuestions";
import StartupMetadata from "./components/StartupMetadata";
import "../Services/services.css";
import "./startup.css";

function StartupContent({ page }) {
    const { pageRef } = useServicePage(page);
    const insights = getStartupInsights(page);
    return <main ref={pageRef} className="service-page startup-page">
        <StartupMetadata page={page} /><ServiceHero page={page} /><ServiceStories page={page} />
        {page.isOverview && <CategoryDirectory groups={startupMenuGroups} pages={startupPages} labels={startupLabels} basePath="/startup-enablement" directoryId="startup-directory-title" />}
        <ServiceOfferings page={page} /><CategoryProcess labels={startupLabels} />
        <ServiceStatement page={page} statement={startupLabels.statement} />
        <ServiceTechnologies page={page} heading={startupLabels.technologyTitle} description={startupLabels.technologyDescription} />
        <ServiceFeaturedInsights insights={insights} /><ServiceInsights insights={insights} />
        <CategoryQuestions page={page} pages={startupPages} labels={startupLabels} basePath="/startup-enablement" navigationLabel="Related startup capabilities" />
        <ServiceContactCTA />
    </main>;
}
export default function Startup() {
    const { startupSlug } = useParams();
    const page = startupSlug ? getStartupPage(startupSlug) : startupOverview;
    if (!page) return <main className="min-h-[60vh] bg-slate-950 pt-40 pb-20 text-white"><title>Startup capability not found | Ignotec</title><meta name="robots" content="noindex" /><SectionContainer><h1 className="text-3xl font-medium">We couldn't find that startup capability.</h1><p className="mt-4 text-slate-300">Explore our launch and scale capabilities to find the next step for your startup.</p><Link to="/startup-enablement" className="mt-6 inline-block text-purple-200 underline">View Startup Enablement</Link></SectionContainer></main>;
    return <StartupContent key={page.slug || "startup-overview"} page={page} />;
}
