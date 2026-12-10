import { industryMenuGroups } from "./industryMenu";
import { insightMenuGroups } from "./insightMenu";

export const footerColumns = [
    { title: "Industries", groups: industryMenuGroups },
    { title: "Insights", groups: insightMenuGroups },
    {
        title: "Quick Links",
        links: [
            ["Start Here", "/"],
            ["Who we are", "/about"],
            ["Career", "/careers"],
            ["Blogs", "/insights/blogs"],
            ["Gizmo", "/gizmo"],
            ["Connect With Us", "/contact"],
        ],
    },
];
export const legalLinks = [
    ["Privacy Policy", "/privacy-policy"],
    ["Terms & Conditions", "/terms"],
    ["Sitemap", "/sitemap"],
    ["Cookie Policy", "/cookie-policy"],
];
