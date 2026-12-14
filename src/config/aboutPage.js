import { contactEmail, socialLinks } from "./contact.js";

export const aboutSections = [
    { id: "who-we-are", label: "Who We Are" },
    { id: "mission-vision", label: "Mission & Vision" },
    { id: "our-approach", label: "Our Approach" },
    { id: "portfolio", label: "Our Portfolio" },
    { id: "partners-collaborations", label: "Partners & Collaborations" },
    { id: "leadership-team", label: "Leadership & Team" },
    { id: "life-at-ignotec", label: "Life at Ignotec" },
    { id: "global-presence", label: "Global Presence" },
];
export const aboutAliases = Object.fromEntries(aboutSections.map((section) => [section.id, section.id]));
export const aboutPage = {
    slug: "", name: "About Us", introImage: "/images/about/collaboration.webp",
    metaDescription: "Meet Ignotec: connected software engineering, AI, digital marketing, commerce and managed IT. Explore our mission, approach, team capabilities and collaboration.",
    hero: { label: "ABOUT IGNOTEC", lines: ["Technology with purpose.", "Ideas with possibility.", "Progress, together."], button: "Get in touch", path: "/contact", navigationLabel: "Explore Ignotec" },
    who: {
        label: "WHO WE ARE", title: "Built on expertise. Driven by innovation.",
        description: "Ignotec brings together software engineering, artificial intelligence, digital marketing, digital commerce and managed IT services. We help businesses make sense of their digital challenges, connect the right capabilities and turn a defined need into a practical next step.",
        detail: "Our starting point is your business: the people you serve, the work you need to improve and the systems you already use. From a first website to a connected application or business workflow, we focus on useful experiences, clear ownership and technology that can be maintained.",
        illustrationLabel: "A line illustration of a hot-air balloon rising towards new possibilities",
    },
    mission: {
        label: "MISSION & VISION", heading: "A clear purpose. A shared direction.",
        missionTitle: "Our mission", mission: "Help businesses simplify operations, strengthen their digital capabilities and build useful experiences through connected technology and thoughtful delivery.",
        visionTitle: "Our vision", vision: "A future where businesses can turn ambitious ideas into accessible, adaptable digital solutions that create lasting value for the people using them.",
        valuesLabel: "OUR CORE VALUES", values: [
            { title: "Integrity", description: "Be clear about scope, responsibilities and what the work can realistically achieve." },
            { title: "Curiosity", description: "Ask useful questions, understand the context and explore better ways to solve the problem." },
            { title: "Care in delivery", description: "Pay attention to the experience, the details and the people who will maintain the result." },
        ],
    },
    approach: {
        label: "THE IGNOTEC WAY", title: "Connect the right expertise around the next step that matters.", image: "/images/about/nature.webp",
        stages: [
            { title: "Understand", description: "Listen to your goals, map the existing process and identify the people and systems involved." },
            { title: "Build", description: "Bring design, engineering and digital expertise into a focused, reviewable delivery plan." },
            { title: "Evolve", description: "Use feedback, practical measurement and clear support ownership to guide the next improvements." },
        ],
    },
    portfolio: {
        label: "OUR PORTFOLIO", title: "Explore what we can build together.",
        description: "Illustrative project directions across our service divisions. Each engagement begins with its own requirements, scope and delivery plan.",
        previous: "Previous project directions", next: "Next project directions",
        cards: [
            { title: "Business software that connects the work", category: "Software Engineering & AI", description: "Custom applications, portals and controlled automation shaped around a useful business workflow.", path: "/services/custom-software-development", image: "/images/blogs/guide-software.webp", alt: "Software development in progress" },
            { title: "Digital experiences that make the next step clear", category: "Digital Marketing & Growth", description: "Useful websites, search content and measurable campaigns that support real customer decisions.", path: "/services/seo-ai-search-optimisation", image: "/images/blogs/guide-search.webp", alt: "Digital tools used to understand search and website experiences" },
            { title: "Commerce connected to daily operations", category: "Digital Commerce", description: "Storefronts, product information and integrations that connect shopping with fulfilment workflows.", path: "/services/ecommerce-design-development", image: "/images/industries/retail.webp", alt: "Products displayed in a retail store" },
            { title: "A clearer foundation for business IT", category: "Managed IT Services", description: "Infrastructure planning, cloud connections and operational support with explicit responsibilities.", path: "/services/it-infrastructure-management", image: "/images/blogs/guide-cloud.webp", alt: "Business computing and network infrastructure" },
        ],
    },
    collaboration: {
        label: "PARTNERS & COLLABORATIONS", title: "Shared expertise. Better connections.",
        description: "Good collaboration makes responsibilities clearer and brings the right skills to the problem. We welcome conversations with businesses, technology specialists and creative teams about a well-defined opportunity to work together.",
        detail: "We shape the working arrangement around the engagement: agree the scope, systems involved, decision owners and communication rhythm before delivery begins.",
        image: "/images/about/collaboration.webp", alt: "Professionals collaborating around a shared project", button: "Explore a collaboration", path: "/contact",
    },
    team: {
        label: "LEADERSHIP & TEAM", title: "Different disciplines. One connected way of working.",
        description: "Our delivery model brings engineering, design, growth and IT responsibilities into one project conversation. Meet the capabilities behind the work.",
        previous: "Previous team capabilities", next: "Next team capabilities",
        cards: [
            { title: "Engineering & AI", role: "Applications, integrations and automation", description: "Turn requirements into maintainable software and controlled digital workflows.", image: "/images/blogs/guide-software.webp", alt: "A software engineering workspace", path: "/services/custom-software-development" },
            { title: "Experience & Design", role: "Web experiences and creative direction", description: "Make complex information easier to understand and the next action easier to take.", image: "/images/services/digital-experience.webp", alt: "A professional working with a digital interface", path: "/services/web-design-development" },
            { title: "Growth & Commerce", role: "Search, campaigns and connected stores", description: "Connect customer discovery with useful content and a considered buying experience.", image: "/images/blogs/guide-analytics.webp", alt: "Digital analysis supporting growth decisions", path: "/services/ecommerce-marketing-growth" },
            { title: "IT & Operations", role: "Infrastructure and service continuity", description: "Clarify the systems, access and operational responsibilities that support delivery.", image: "/images/blogs/guide-cloud.webp", alt: "Connected computing infrastructure", path: "/services/cloud-network-services" },
        ],
    },
    life: {
        label: "LIFE AT IGNOTEC", title: "Better work starts with curiosity, collaboration and shared learning.",
        description: "We value clear communication, thoughtful questions and the willingness to learn from different disciplines. That is the working culture we aim to bring to each project and team conversation.",
        button: "Explore careers", path: "/careers",
        images: [
            { src: "/images/about/workplace.webp", alt: "An illustrative collaborative working environment" },
            { src: "/images/about/collaboration.webp", alt: "An illustrative team planning discussion" },
            { src: "/images/services/software-team.webp", alt: "Professionals reviewing a project together" },
            { src: "/images/industries/professional.webp", alt: "A shared professional workspace" },
            { src: "/images/services/digital-experience.webp", alt: "Working with a digital business application" },
        ],
        imageNote: "Workplace imagery illustrates our approach to collaboration.",
    },
    presence: {
        label: "GLOBAL PRESENCE", title: "Connected conversations. Wherever your next idea begins.",
        description: "Start a conversation with Ignotec about your business, location and delivery needs. We agree communication, availability and project responsibilities as part of the engagement.",
        tabs: [
            { id: "projects", title: "Project enquiries", icon: "globe", heading: "Let's understand your next step.", description: "Tell us what you want to build or improve, the platforms you use and the people the project should support.", linkLabel: "Discuss a project", path: "/contact" },
            { id: "collaborations", title: "Collaborations", icon: "network", heading: "Bring your expertise to a shared opportunity.", description: "Share your capabilities, the opportunity you have in mind and the working arrangement you would like to explore.", linkLabel: "Start a collaboration", path: "/contact" },
            { id: "careers", title: "Careers & community", icon: "people", heading: "Explore where your skills could fit.", description: "Discover the careers area to explore opportunities and learn more about the capabilities connected through our work.", linkLabel: "Explore careers", path: "/careers" },
        ],
        email: contactEmail, socialLinks: socialLinks.filter((link) => ["LinkedIn", "Instagram", "Behance"].includes(link.name)),
        emailLabel: "Email Ignotec", socialLabel: "Connect with Ignotec",
    },
};
