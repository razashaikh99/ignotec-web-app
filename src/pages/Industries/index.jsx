import { Link, Navigate, useParams } from "react-router-dom";
import { getIndustryPage, getIndustryInsights, industryAliases, industriesOverview } from "../../config/industryPages";
import ServiceHero from "../Services/components/ServiceHero";
import ServiceOfferings from "../Services/components/ServiceOfferings";
import ServiceTechnologies from "../Services/components/ServiceTechnologies";
import ServiceFeaturedInsights from "../Services/components/ServiceFeaturedInsights";
import ServiceInsights from "../Services/components/ServiceInsights";
import ServiceContactCTA from "../Services/components/ServiceContactCTA";
import useServicePage from "../Services/index.function";
import IndustryMetadata from "./components/IndustryMetadata";
import IndustryIntro from "./components/IndustryIntro";
import IndustryPriorities from "./components/IndustryPriorities";
import IndustryApproach from "./components/IndustryApproach";
import IndustryScope from "./components/IndustryScope";
import IndustryScenarios from "./components/IndustryScenarios";
import IndustryQuestions from "./components/IndustryQuestions";
import { industryLabels } from "../../config/industryPages";
import "../Services/services.css";
import "./industries.css";

function IndustryContent({ page }) {
    const { pageRef } = useServicePage(page);
    const insights = getIndustryInsights(page);
    return <main ref={pageRef} className="service-page industry-page">
        <IndustryMetadata page={page} /><ServiceHero page={page} /><IndustryIntro page={page} />
        <ServiceOfferings page={page} /><IndustryPriorities /><IndustryApproach page={page} /><IndustryScope page={page} />
        <ServiceTechnologies page={page} heading={industryLabels.technologies} description={industryLabels.technologyDescription} />
        <ServiceFeaturedInsights insights={insights} /><ServiceInsights insights={insights} /><IndustryScenarios page={page} />
        <IndustryQuestions page={page} /><ServiceContactCTA />
    </main>;
}
export default function Industries() {
    const { industrySlug } = useParams();
    if (industryAliases[industrySlug]) return <Navigate to={`/industries/${industryAliases[industrySlug]}`} replace />;
    const page = industrySlug ? getIndustryPage(industrySlug) : industriesOverview;
    if (!page) return <main className="min-h-[60vh] bg-slate-950 px-6 pt-40 pb-20 text-white"><title>Industry not found | Ignotec</title><meta name="robots" content="noindex" /><h1 className="text-3xl">We couldn't find that industry.</h1><Link to="/industries" className="mt-6 inline-block underline">View all industries</Link></main>;
    return <IndustryContent key={page.slug || "industries-overview"} page={page} />;
}
