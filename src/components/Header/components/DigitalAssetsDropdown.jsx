import Button from "../../Button";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { featureCard2 } from "../../../assets/images";

const groups = [
  {
    title: "Business Software",
    items: [
      ["ERP & Business Management", "erp-business-management"],
      ["CRM & Sales Management", "crm-sales-management"],
      ["POS & Retail Software", "pos-retail-software"],
      ["E-Commerce Management Software", "ecommerce-management-software"],
      ["Industry-Specific Software", "industry-specific-software"],
    ],
  },
  {
    title: "AI & Digital Tools",
    items: [
      ["AI & Automation Tools", "ai-automation-tools"],
      ["Productivity & Utility Tools", "productivity-utility-tools"],
      ["Marketing & SEO Tools", "marketing-seo-tools"],
      ["Developer Tools & Integrations", "developer-tools-integrations"],
      ["Digital Resources & Templates", "digital-resources-templates"],
    ],
  },
];

const DigitalAssetsDropdown = ({ mobile = false, onNavigate }) => (
  <div
    className={
      mobile
        ? "space-y-3 rounded-lg bg-white p-4"
        : "grid min-h-130 grid-cols-[28%_1fr] bg-white text-black shadow-xl 2xl:min-h-162"
    }
  >
    {mobile ? (
      <Link
        to="/digital-assets"
        onClick={onNavigate}
        className="font-semibold text-[#182b4e] hover:underline"
      >
        All Digital Assets →
      </Link>
    ) : (
      <aside className="bg-[#f3f3f3] p-8 2xl:p-14">
        <Link
          to="/digital-assets"
          onClick={onNavigate}
          className="text-2xl font-medium hover:underline"
        >
          Digital Assets
        </Link>
        <img
          src={featureCard2}
          alt=""
          className="mt-8 aspect-3/2 w-full object-cover"
        />
        <h3 className="mt-7 text-lg font-medium leading-relaxed 2xl:text-xl">
          Intelligent products. Smarter businesses.
        </h3>
        <p className="mt-3 text-sm leading-6 text-[#304971]">Discover software and digital tools built by Ignotec.</p>
        <Button
          to="/digital-assets"
          onClick={onNavigate}
          variant="text"
          className="mt-7  hover:underline"
        >
          EXPLORE DIGITAL ASSETS
        </Button>
      </aside>
    )}
    <div
      className={
        mobile
          ? "space-y-3"
          : "grid grid-cols-2 content-start gap-8 px-10 py-8 2xl:gap-12 2xl:px-24"
      }
    >
      {groups.map((group) => (
        <div key={group.title}>
          <h3 className="text-base font-medium text-[#182b4e] 2xl:text-lg">
            {group.title}
          </h3>
          <ul className="mt-2 space-y-1.5 xl:mt-3 xl:space-y-2">
            {group.items.map(([label, slug]) => (
              <li key={slug}>
                <Link
                  to={`/digital-assets/${slug}`}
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
        </div>
      ))}
    </div>
  </div>
);

export default DigitalAssetsDropdown;
