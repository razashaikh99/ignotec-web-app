import Button from "../../Button";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { featureCard1 } from "../../../assets/images";

const groups = [
  {
    title: "Software Engineering & AI",
    items: [
      ["Custom Software Development", "custom-software-development"],
      ["Web Design & Development", "web-design-development"],
      ["Mobile App Development", "mobile-app-development"],
      ["AI Development & Automation", "ai-business-automation"],
      ["SaaS & Product Engineering", "saas-product-development"],
    ],
  },
  {
    title: "Digital Marketing & Growth",
    items: [
      ["SEO & AI Search Optimisation", "seo-ai-search-optimisation"],
      ["Social Media Marketing", "social-media-marketing"],
      ["PPC & Performance Marketing", "ppc-performance-marketing"],
      ["Branding & Creative Design", "branding-creative-design"],
      ["Content Marketing & Strategy", "content-marketing-strategy"],
    ],
  },
  {
    title: "Digital Commerce",
    items: [
      ["E-Commerce Development", "ecommerce-design-development"],
      ["E-Commerce Store Management", "ecommerce-store-management"],
      ["Marketplace Management", "marketplace-management"],
      ["E-Commerce Marketing", "ecommerce-marketing-growth"],
      [
        "Commerce Automation & Integration",
        "ecommerce-automation-integration",
      ],
    ],
  },
  {
    title: "Managed IT Services",
    items: [
      ["IT Helpdesk & Technical Support", "it-helpdesk-technical-support"],
      ["IT Infrastructure Management", "it-infrastructure-management"],
      ["Cloud & Network Services", "cloud-network-services"],
      ["Cybersecurity & Data Protection", "cybersecurity-data-protection"],
      ["IT Consulting & Procurement", "it-consulting-procurement"],
    ],
  },
  // { title: "Online Strategy Consultation", path: "/services/online-strategy-consultation" },
];

const ServiceGroup = ({ group, onNavigate }) => (
  <div>
    <h3 className="text-base font-medium text-[#182b4e] 2xl:text-lg">
      {group.path ? (
        <Link to={group.path} onClick={onNavigate} className="hover:underline">
          {group.title}
        </Link>
      ) : (
        group.title
      )}
    </h3>
    {group.items && (
      <ul className="mt-2 space-y-1.5 xl:mt-3 xl:space-y-2">
        {group.items.map(([label, slug]) => (
          <li key={slug}>
            <Link
              to={`/services/${slug}`}
              onClick={onNavigate}
              className="group/link inline-flex items-center gap-2 text-[13px] leading-5 text-[#304971] hover:text-purple-700 focus-visible:underline 2xl:text-base"
            >
              {label}
              <ArrowRight
                aria-hidden="true"
                className="size-4 shrink-0 transition-transform group-hover/link:translate-x-1"
              />
            </Link>
          </li>
        ))}
      </ul>
    )}
  </div>
);

const ServicesDropdown = ({ mobile = false, onNavigate }) => {
  if (mobile) {
    return (
      <div className="space-y-3 rounded-lg bg-white p-4">
        <Link
          to="/services"
          onClick={onNavigate}
          className="font-semibold text-[#182b4e] hover:underline"
        >
          All Services →
        </Link>
        {groups.map((group) => (
          <ServiceGroup
            key={group.title}
            group={group}
            onNavigate={onNavigate}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-[28%_1fr] bg-white text-black shadow-xl">
      <aside className="bg-[#f3f3f3] p-8 2xl:p-14">
        <Link
          to="/services"
          onClick={onNavigate}
          className="text-2xl font-medium hover:underline"
        >
          Services
        </Link>
        <img
          src={featureCard1}
          alt=""
          className="mt-8 aspect-3/2 w-full object-cover"
        />
        <h3 className="mt-7 text-lg font-medium leading-relaxed 2xl:text-xl">
          Technology that drives business forward.
        </h3>
        <p className="mt-3 text-sm leading-6 text-[#304971]">Build, transform and grow with integrated digital expertise.</p>
        <Button
          to="/services"
          onClick={onNavigate}
          variant="text"
          className="mt-7  hover:underline"
        >
          EXPLORE SERVICES
        </Button>
      </aside>
      <div className="grid grid-cols-2 gap-8 px-10 py-8 2xl:gap-12 2xl:px-24">
        <div className="space-y-6">
          {groups.slice(0, 2).map((group) => (
            <ServiceGroup
              key={group.title}
              group={group}
              onNavigate={onNavigate}
            />
          ))}
        </div>
        <div className="space-y-6">
          {groups.slice(2).map((group) => (
            <ServiceGroup
              key={group.title}
              group={group}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServicesDropdown;
