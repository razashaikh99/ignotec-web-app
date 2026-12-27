import { Link, useParams } from "react-router-dom";
import SectionContainer from "../../components/SectionContainer";
import { getDigitalAssetPage, getDigitalAssetInsights, digitalAssetsOverview, digitalAssetLabels } from "../../config/digitalAssetPages";
import ServiceHero from "../Services/components/ServiceHero";
import ServiceStories from "../Services/components/ServiceStories";
import ServiceOfferings from "../Services/components/ServiceOfferings";
import ServiceStatement from "../Services/components/ServiceStatement";
import ServiceTechnologies from "../Services/components/ServiceTechnologies";
import ServiceFeaturedInsights from "../Services/components/ServiceFeaturedInsights";
import ServiceInsights from "../Services/components/ServiceInsights";
import ServiceContactCTA from "../Services/components/ServiceContactCTA";
import useServicePage from "../Services/index.function";
import DigitalAssetMetadata from "./components/DigitalAssetMetadata";
import DigitalAssetDirectory from "./components/DigitalAssetDirectory";
import DigitalAssetProcess from "./components/DigitalAssetProcess";
import DigitalAssetQuestions from "./components/DigitalAssetQuestions";
import "../Services/services.css";
import "./digital-assets.css";

function DigitalAssetContent({ page }) {
    const { pageRef } = useServicePage(page);
    const insights = getDigitalAssetInsights(page);
    return <main ref={pageRef} className="service-page digital-assets-page">
        <DigitalAssetMetadata page={page} /><ServiceHero page={page} /><ServiceStories page={page} />
        {page.isOverview && <DigitalAssetDirectory />}
        <ServiceOfferings page={page} /><DigitalAssetProcess />
        <ServiceStatement page={page} statement={digitalAssetLabels.statement} />
        <ServiceTechnologies page={page} heading={digitalAssetLabels.technologyTitle} description={digitalAssetLabels.technologyDescription} />
        <ServiceFeaturedInsights insights={insights} /><ServiceInsights insights={insights} />
        <DigitalAssetQuestions page={page} /><ServiceContactCTA />
    </main>;
}
export default function DigitalAssets() {
    const { assetSlug } = useParams();
    const page = assetSlug ? getDigitalAssetPage(assetSlug) : digitalAssetsOverview;
    if (!page) return <main className="min-h-[60vh] bg-slate-950 pt-40 pb-20 text-white"><title>Digital asset not found | Ignotec</title><meta name="robots" content="noindex" /><SectionContainer><h1 className="text-3xl font-medium">We couldn't find that digital asset.</h1><p className="mt-4 text-slate-300">Explore our software and tool categories to find a useful starting point.</p><Link to="/digital-assets" className="mt-6 inline-block text-purple-200 underline">View all digital assets</Link></SectionContainer></main>;
    return <DigitalAssetContent key={page.slug || "digital-assets-overview"} page={page} />;
}
