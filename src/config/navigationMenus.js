import { featureCard1, featureCard2, featureCard3, featureCard4, heroSlide2 } from "../assets/images";
import { serviceMenuGroups } from "./serviceMenu";
import { industryMenuGroups } from "./industryMenu";
import { insightMenuGroups } from "./insightMenu";

import { digitalAssetsMenuGroups } from "./digitalAssetsMenu";

import { startupMenuGroups } from "./startupMenu";

const aboutMenuGroups = [
    {
        title: "Our Company",
        items: [
            ["Who We Are", "/about"],
            ["Mission & Vision", "/about#mission-vision"],
            ["Leadership & Team", "/about#leadership-team"],
            ["Our Approach", "/about#our-approach"],
            ["Global Presence", "/about#global-presence"],
        ],
    },
    {
        title: "Connect With Us",
        items: [
            ["Partners & Collaborations", "/about#partners-collaborations"],
            ["Our Portfolio", "/about#portfolio"],
            ["Careers", "/careers"],
            ["Life at Ignotec", "/about#life-at-ignotec"],
            ["Contact Us", "/contact"],
        ],
    },
];

export const navigationMenus = {
    "/services": {
        mobileTitle: "All Services",
        title: "Services",
        image: featureCard1,
        heading: "Technology that drives business forward.",
        description: "Build, transform and grow with integrated digital expertise.",
        buttonLabel: "EXPLORE SERVICES",
        groups: serviceMenuGroups,
        relativeLinks: true,
    },
    "/industries": {
        mobileTitle: "All Industries",
        title: "Industries",
        image: heroSlide2,
        heading: "Industry expertise. Real business impact.",
        description: "Technology tailored to the challenges of your industry.",
        buttonLabel: "EXPLORE INDUSTRIES",
        groups: industryMenuGroups,
        relativeLinks: true,
    },
    "/digital-assets": {
        mobileTitle: "All Digital Assets",
        title: "Digital Assets",
        image: featureCard2,
        heading: "Intelligent products. Smarter businesses.",
        description: "Discover software and digital tools built by Ignotec.",
        buttonLabel: "EXPLORE DIGITAL ASSETS",
        groups: digitalAssetsMenuGroups,
        relativeLinks: true,
    },
    "/startup-enablement": {
        mobileTitle: "Startup Enablement",
        title: "Startup Enablement",
        image: featureCard4,
        heading: "From idea to impact.",
        description: "Your technology and growth partner at every stage of the startup journey.",
        buttonLabel: "BUILD YOUR STARTUP",
        groups: startupMenuGroups,
    },
    "/insights": {
        mobileTitle: "All Insights",
        title: "Insights",
        image: featureCard3,
        heading: "Knowledge that drives innovation.",
        description: "Explore ideas, research and perspectives shaping the digital future.",
        buttonLabel: "EXPLORE INSIGHTS",
        groups: insightMenuGroups,
    },
    "/about": {
        mobileTitle: "About Us",
        title: "About Us",
        image: featureCard3,
        heading: "Built on expertise. Driven by innovation.",
        description: "Discover the people, purpose and thinking behind Ignotec.",
        buttonLabel: "DISCOVER IGNOTEC",
        groups: aboutMenuGroups,
    },
};
