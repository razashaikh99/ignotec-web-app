import { careerBg, featureCard1, featureCard2, featureCard3, featureCard4, featureCard5, featureCard6, featureCard7, heroSlide1, heroSlide2, service_card_1, service_card_2, service_card_3, service_card_4 } from "../assets/images";
import heroVideo from "../assets/videos/global-sldier-video.mp4";
import { aws } from "../assets/images";

export const partnersContent = {
    title: "Powered by Modern Technology",
    description: "We leverage modern development frameworks, cloud platforms and intelligent technologies to build secure, scalable and future-ready digital solutions.",
    buttonText: "EXPLORE OUR TECHNOLOGIES",
    buttonPath: "/services#service-technologies-title",
    partners: [
        { id: "react", name: "React", icon: "react", color: "#087ea4" },
        { id: "nextjs", name: "Next.js", icon: "nextjs", color: "#111111" },
        { id: "nodejs", name: "Node.js", icon: "nodejs", color: "#43853d" },
        { id: "python", name: "Python", icon: "python", color: "#3776ab" },
        { id: "dotnet", name: ".NET", icon: "dotnet", color: "#512bd4" },
        { id: "postgresql", name: "PostgreSQL", icon: "postgresql", color: "#4169e1" },
        { id: "aws", name: "AWS", image: aws },
        { id: "azure", name: "Microsoft Azure", icon: "azure", color: "#0078d4" },
        { id: "shopify", name: "Shopify", icon: "shopify", color: "#5e8e3e" },
    ],
};

export const careersContent = {
    label: "CAREERS AT IGNOTEC",
    title: "Build Your Future. Shape What's Next.",
    description: "Explore opportunities to innovate, collaborate and create meaningful digital experiences with Ignotec.",
    buttonText: "EXPLORE CAREERS",
    buttonPath: "/careers",
    image: careerBg,
};

export const navItems = [
    {
        id: 1,
        label: "Services",
        path: "/services",
        hasDropdown: true,
    },
    {
        id: 2,
        label: "Industries",
        path: "/industries",
        hasDropdown: true,
    },
    {
        id: 3,
        label: "Digital Assets",
        path: "/digital-assets",
        hasDropdown: true,
    },
    {
        id: 4,
        label: "Startup Enablement",
        path: "/startup-enablement",
        hasDropdown: true,
    },
];

export const heroSlides = [
    {
        id: 1,
        category: "Technology & Business Transformation",
        title: "Engineering Technology for a Smarter Tomorrow",
        description:
            "Transform your business with scalable software, artificial intelligence and integrated digital solutions built for sustainable growth.",
        buttonText: "Explore Our Services",
        buttonPath: "/services",
        video: heroVideo,
        image: heroSlide1,
    },
    {
        id: 2,
        category: "AI & Automation",
        title: "Transforming Businesses with AI & Intelligent Automation",
        description:
            "Simplify complex operations, enhance productivity and unlock new opportunities with AI-powered applications and intelligent business automation.",
        buttonText: "Explore AI Solutions",
        buttonPath: "/services/ai-business-automation",
        image: heroSlide2,
    },
    {
        id: 3,
        category: "Digital Growth & Commerce",
        title: "Building Digital Experiences. Driving Business Growth.",
        description:
            "Connect with your customers, strengthen your digital presence and scale your business through performance-driven marketing and digital commerce.",
        buttonText: "Discover Growth Solutions",
        buttonPath: "/services/ppc-performance-marketing",
        image: heroSlide1,
    },
];

export const featuredInsights = [
    {
        id: 1,
        type: "Technology Insights",
        title: "The Future of AI-Driven Digital Transformation",
        description:
            "Discover how artificial intelligence, intelligent automation and modern digital technologies are transforming business operations, improving efficiency and enabling sustainable enterprise growth.",
        image: featureCard1,
        path: "/insights/technology",
    },
    {
        id: 2,
        type: "Software Engineering",
        title: "Building Scalable Software for Modern Businesses",
        description:
            "Explore how custom software development, modern architectures and cloud-native technologies help businesses build secure, scalable and high-performance digital solutions.",
        image: featureCard2,
        path: "/insights/blogs/custom-software-saas-development-roadmap",
    },
    {
        id: 3,
        type: "Artificial Intelligence",
        title: "AI Agents: Transforming Business Operations",
        description:
            "Discover how AI agents, generative AI and intelligent automation can streamline workflows, enhance decision-making and improve operational efficiency across industries.",
        image: featureCard3,
        path: "/insights/blogs/ai-agents-workflow-automation",
    },
    {
        id: 4,
        type: "Digital Marketing",
        title: "The Future of Search: SEO, AEO & GEO",
        description:
            "Explore how search engine optimisation, answer engine optimisation and generative engine optimisation help businesses strengthen visibility across traditional and AI-powered search platforms.",
        image: featureCard4,
        path: "/insights/blogs/seo-aeo-geo-strategy-pakistan",
    },
    {
        id: 5,
        type: "Cloud & IT",
        title: "Building Secure and Resilient IT Infrastructure",
        description:
            "Discover how cloud computing, cybersecurity and managed IT services help businesses strengthen infrastructure, protect critical data and maintain operational continuity.",
        image: featureCard5,
        path: "/insights/blogs/managed-it-cloud-cybersecurity-basics",
    },
    {
        id: 6,
        type: "Digital Commerce",
        title: "The Next Era of Intelligent E-Commerce",
        description:
            "Explore how AI-powered commerce, omnichannel strategies and intelligent automation are reshaping online shopping experiences, customer engagement and sustainable e-commerce growth.",
        image: featureCard6,
        path: "/insights/blogs/shopify-woocommerce-custom-commerce",
    },
    {
        id: 7,
        type: "Business Automation",
        title: "Automating Workflows for Smarter Business Growth",
        description:
            "Learn how intelligent workflow automation, integrated business systems and AI-powered tools can reduce manual processes, improve productivity and accelerate business growth.",
        image: featureCard7,
        path: "/insights/blogs/crm-sales-operations-automation",
    },
    {
        id: 8,
        type: "Digital Products",
        title: "How SaaS Is Reshaping the Future of Business",
        description:
            "Discover how cloud-based software, scalable SaaS platforms and innovative digital products enable businesses to modernise operations, improve accessibility and adapt to changing demands.",
        image: featureCard3,
        path: "/insights/blogs/custom-software-saas-development-roadmap",
    },
];

export const statisticsContent = {
    title: "Transforming Businesses Through Technology, Intelligence & Innovation",
    description:
        "Ignotec brings together software engineering, artificial intelligence, digital marketing, digital commerce and managed IT services to help businesses simplify operations, strengthen digital capabilities and achieve sustainable growth.",

    stats: [
        {
            id: 1,
            value: "4",
            label: "Integrated Service Divisions",
        },
        {
            id: 2,
            value: "20",
            label: "Specialised Service Areas",
        },
        {
            id: 3,
            value: "10",
            label: "Target Industry Sectors",
        },
    ],
};

export const servicesContent = {
    title: "Our services",
    buttonText: "DISCOVER OUR FULL CAPABILITIES",
    buttonPath: "/services",

    cards: [
        {
            id: 1,
            title: "Software Engineering & AI",
            description:
                "Build scalable software, web and mobile applications, SaaS platforms and intelligent AI-powered automation tailored to your business needs.",
            image: service_card_1,
            path: "/services/custom-software-development",
        },
        {
            id: 2,
            title: "Digital Marketing & Growth",
            description:
                "Accelerate business growth through SEO, AI search optimisation, social media marketing, paid advertising and data-driven creative strategies.",
            image: service_card_2,
            path: "/services/seo-ai-search-optimisation",
        },
        {
            id: 3,
            title: "Digital Commerce",
            description:
                "Launch, manage and scale your online business with e-commerce development, marketplace management and intelligent commerce automation.",
            image: service_card_3,
            path: "/services/ecommerce-design-development",
        },
        {
            id: 4,
            title: "Managed IT Services",
            description:
                "Keep your business secure and connected with professional IT helpdesk support, infrastructure management, cloud services and cybersecurity.",
            image: service_card_4,
            path: "/services/it-infrastructure-management",
        },
        {
            id: 5,
            title: "Cloud Solutions",
            description:
                "From cloud migration to optimisation, we create secure, scalable environments that improve agility and reduce complexity.",
            image: service_card_2,
            path: "/services/cloud-network-services",
        },
    ],
};
