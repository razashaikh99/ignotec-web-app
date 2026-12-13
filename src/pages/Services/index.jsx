import { Link, Navigate, useParams } from "react-router-dom";
import { getServicePage, serviceAliases, servicesOverview } from "../../config/servicePages";
import { getServiceInsights } from "../../config/serviceInsights";
import SectionContainer from "../../components/SectionContainer";
import ServiceMetadata from "./components/ServiceMetadata";
import ServiceHero from "./components/ServiceHero";
import ServiceStories from "./components/ServiceStories";
import ServiceOfferings from "./components/ServiceOfferings";
import ServiceStatement from "./components/ServiceStatement";
import ServiceTechnologies from "./components/ServiceTechnologies";
import ServiceFeaturedInsights from "./components/ServiceFeaturedInsights";
import ServiceInsights from "./components/ServiceInsights";
import ServiceQuestions from "./components/ServiceQuestions";
import ServiceContactCTA from "./components/ServiceContactCTA";
import useServicePage from "./index.function";
import "./services.css";

function ServiceContent({ page }) {
    const { pageRef } = useServicePage(page);
    const insights = getServiceInsights(page);
    return <main ref={pageRef} className="service-page">
        <ServiceMetadata page={page} />
        <ServiceHero page={page} />
        <ServiceStories page={page} />
        <ServiceOfferings page={page} />
        <ServiceStatement page={page} />
        <ServiceTechnologies page={page} />
        <ServiceFeaturedInsights insights={insights} />
        <ServiceInsights insights={insights} />
        <ServiceQuestions page={page} />
        <ServiceContactCTA />
    </main>;
}

export default function Services() {
    const { serviceSlug } = useParams();
    if (serviceAliases[serviceSlug]) return <Navigate to={`/services/${serviceAliases[serviceSlug]}`} replace />;
    const page = serviceSlug ? getServicePage(serviceSlug) : servicesOverview;
    if (!page) return <main className="min-h-[60vh] bg-slate-950 pt-40 pb-20 text-white"><title>Service not found | Ignotec</title><meta name="robots" content="noindex" /><SectionContainer><h1 className="text-3xl font-medium">We couldn't find that service.</h1><p className="mt-4 text-slate-300">Explore our service areas to find the support you need.</p><Link to="/services" className="mt-6 inline-block text-purple-200 underline">View all services</Link></SectionContainer></main>;
    return <ServiceContent key={page.slug || "services-overview"} page={page} />;
}
