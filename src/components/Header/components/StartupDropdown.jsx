import Button from "../../Button";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { featureCard4 } from "../../../assets/images";

const groups = [
    { title: "Launch Your Startup", items: [
        ["Idea Validation", "/startup-enablement/idea-validation"],
        ["Product Discovery & Strategy", "/startup-enablement/product-discovery-strategy"],
        ["MVP Development", "/startup-enablement/mvp-development"],
        ["Startup Branding", "/startup-enablement/startup-branding"],
        ["Go-to-Market Strategy", "/startup-enablement/go-to-market-strategy"],
    ] },
    { title: "Scale Your Startup", items: [
        ["Technology Consulting", "/startup-enablement/technology-consulting"],
        ["Product Scaling", "/startup-enablement/product-scaling"],
        ["Customer Acquisition", "/startup-enablement/customer-acquisition"],
        ["Operational Automation", "/startup-enablement/operational-automation"],
        ["Dedicated Technology Teams", "/startup-enablement/dedicated-technology-teams"],
    ] },
];

const StartupDropdown = ({ mobile = false, onNavigate }) => (
    <div className={mobile ? "space-y-3 rounded-lg bg-white p-4" : "grid min-h-130 grid-cols-[28%_1fr] bg-white text-black shadow-xl 2xl:min-h-162"}>
        {mobile ? (
            <Link to="/startup-enablement" onClick={onNavigate} className="font-semibold text-[#182b4e] hover:underline">Startup Enablement →</Link>
        ) : (
            <aside className="bg-[#f3f3f3] p-8 2xl:p-14">
                <Link to="/startup-enablement" onClick={onNavigate} className="text-2xl font-medium hover:underline">Startup Enablement</Link>
                <img src={featureCard4} alt="" className="mt-8 aspect-3/2 w-full object-cover" />
                <h3 className="mt-7 text-lg font-medium leading-relaxed 2xl:text-xl">From idea to impact.</h3>
                <p className="mt-3 text-sm leading-6 text-[#304971]">Your technology and growth partner at every stage of the startup journey.</p>
                <Button to="/startup-enablement" onClick={onNavigate} variant="text" className="mt-7  hover:underline">BUILD YOUR STARTUP</Button>
            </aside>
        )}
        <div className={mobile ? "space-y-3" : "grid grid-cols-2 content-start gap-8 px-10 py-8 2xl:gap-12 2xl:px-24"}>
            {groups.map((group) => (
                <div key={group.title}>
                    <h3 className="text-base font-medium text-[#182b4e] 2xl:text-lg">{group.title}</h3>
                    <ul className="mt-2 space-y-1.5 xl:mt-3 xl:space-y-2">
                        {group.items.map(([label, path]) => (
                            <li key={path}>
                                <Link to={path} onClick={onNavigate} className="group/link inline-flex items-center gap-2 text-[13px] leading-5 text-[#304971] hover:text-purple-700 focus-visible:underline 2xl:text-base">
                                    {label}<ArrowRight aria-hidden="true" className="size-4 shrink-0 transition-transform group-hover/link:translate-x-1" />
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
    </div>
);

export default StartupDropdown;
