import { useEffect } from "react";
import { Navigate, useLocation, useParams } from "react-router-dom";
import { aboutPage, aboutAliases } from "../../config/aboutPage";
import useServicePage from "../Services/index.function";
import ServiceContactCTA from "../Services/components/ServiceContactCTA";
import AboutMetadata from "./components/AboutMetadata";
import AboutHero from "./components/AboutHero";
import AboutStory from "./components/AboutStory";
import AboutPurpose from "./components/AboutPurpose";
import AboutCards from "./components/AboutCards";
import AboutCollaboration from "./components/AboutCollaboration";
import AboutLife from "./components/AboutLife";
import AboutPresence from "./components/AboutPresence";
import "../Services/services.css";
import "../Industries/industries.css";
import "./about.css";

function AboutContent() {
    const { pageRef } = useServicePage(aboutPage);
    const { hash } = useLocation();
    useEffect(() => {
        const frame = requestAnimationFrame(() => {
            if (!hash) { window.scrollTo({ top: 0, behavior: "instant" }); return; }
            const target = document.getElementById(hash.slice(1));
            if (!target) return;
            target.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start" });
            target.setAttribute("tabindex", "-1");
            target.focus({ preventScroll: true });
        });
        return () => cancelAnimationFrame(frame);
    }, [hash]);
    return <main ref={pageRef} className="service-page about-page"><AboutMetadata page={aboutPage} /><AboutHero /><AboutStory /><AboutPurpose /><AboutCards type="portfolio" /><AboutCollaboration /><AboutCards type="team" /><AboutLife /><AboutPresence /><ServiceContactCTA /></main>;
}
export default function About() {
    const { aboutSection } = useParams();
    if (aboutSection) return <Navigate to={aboutAliases[aboutSection] ? `/about#${aboutAliases[aboutSection]}` : "/about"} replace />;
    return <AboutContent />;
}
