import { BrowserRouter, Navigate, Route, Routes, useParams } from "react-router-dom";
import Home from "../pages/Home";
import Wrapper from "../components/Wrapper";
import { lazy, Suspense } from "react";

const Contact = lazy(() => import("../pages/Contact"));
const BlogDetail = lazy(() => import("../pages/Blogs/BlogDetail"));
const Blogs = lazy(() => import("../pages/Blogs"));
const Careers = lazy(() => import("../pages/Careers"));
const Services = lazy(() => import("../pages/Services"));
const Industries = lazy(() => import("../pages/Industries"));
const About = lazy(() => import("../pages/About"));
const DigitalAssets = lazy(() => import("../pages/DigitalAssets"));
const Startup = lazy(() => import("../pages/Startup"));
const Insights = lazy(() => import("../pages/Insights"));

function LegacyIndustryRoute() {
    const { industrySlug } = useParams();
    return <Navigate to={industrySlug ? `/industries/${industrySlug}` : "/industries"} replace />;
}

const Router = () => {
    return (
        <BrowserRouter>
            <Routes>
                {routes.map((item) => (
                    <Route
                        key={item.path}
                        path={item.path}
                        element={item.noWrapper ? item.component : <Wrapper>{item.component}</Wrapper>}
                    />
                ))}

                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </BrowserRouter>
    );
};

export default Router;

const routes = [
    ...["/insights", "/insights/:insightCategory", "/insights/:insightCategory/:entrySlug", "/case-studies", "/case-studies/:entrySlug"].map((path) => ({ path, component: <Suspense fallback={<div className="min-h-screen bg-slate-950" role="status" aria-label="Loading Insights" />}><Insights /></Suspense> })),
    { path: "/startup-enablement", component: <Suspense fallback={<div className="min-h-screen bg-slate-950" role="status" aria-label="Loading Startup Enablement" />}><Startup /></Suspense> },
    { path: "/startup-enablement/:startupSlug", component: <Suspense fallback={<div className="min-h-screen bg-slate-950" role="status" aria-label="Loading startup capability" />}><Startup /></Suspense> },
    { path: "/digital-assets", component: <Suspense fallback={<div className="min-h-screen bg-slate-950" role="status" aria-label="Loading digital assets" />}><DigitalAssets /></Suspense> },
    { path: "/digital-assets/:assetSlug", component: <Suspense fallback={<div className="min-h-screen bg-slate-950" role="status" aria-label="Loading digital asset" />}><DigitalAssets /></Suspense> },
    { path: "/about", component: <Suspense fallback={<div className="min-h-screen bg-[#25293d]" role="status" aria-label="Loading About Ignotec" />}><About /></Suspense> },
    { path: "/about/:aboutSection", component: <Suspense fallback={<div className="min-h-screen bg-[#25293d]" role="status" aria-label="Loading About Ignotec" />}><About /></Suspense> },
    { path: "/industries", component: <Suspense fallback={<div className="min-h-screen bg-slate-950" role="status" aria-label="Loading industries" />}><Industries /></Suspense> },
    { path: "/industries/:industrySlug", component: <Suspense fallback={<div className="min-h-screen bg-slate-950" role="status" aria-label="Loading industry" />}><Industries /></Suspense> },
    { path: "/solutions", component: <LegacyIndustryRoute />, noWrapper: true },
    { path: "/solutions/:industrySlug", component: <LegacyIndustryRoute />, noWrapper: true },
    { path: "/services", component: <Suspense fallback={<div className="min-h-screen bg-black" role="status" aria-label="Loading services" />}><Services /></Suspense> },
    { path: "/services/:serviceSlug", component: <Suspense fallback={<div className="min-h-screen bg-black" role="status" aria-label="Loading service" />}><Services /></Suspense> },
    { path: "/careers", component: <Suspense fallback={<div className="min-h-screen bg-[#111214]" role="status" aria-label="Loading careers page" />}><Careers /></Suspense> },
    { path: "/insights/blogs/:slug", component: <Suspense fallback={<div className="min-h-screen bg-slate-950" role="status" aria-label="Loading article" />}><BlogDetail /></Suspense> },
    {
        path: "/insights/blogs",
        component: (
            <Suspense
                fallback={
                    <div
                        className="min-h-screen bg-blogs-background"
                        role="status"
                        aria-label="Loading blogs page"
                    />
                }
            >
                <Blogs />
            </Suspense>
        ),
    },
    {
        path: "/contact",
        component: (
            <Suspense
                fallback={
                    <div
                        className="min-h-screen bg-contact-hero"
                        role="status"
                        aria-label="Loading contact page"
                    />
                }
            >
                <Contact />
            </Suspense>
        ),
    },
    {
        path: "/",
        component: <Home />,
    },
];
