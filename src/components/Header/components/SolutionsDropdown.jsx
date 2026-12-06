import Button from "../../Button";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { heroSlide2 } from "../../../assets/images";

const sectors = [
  {
    title: "Industries We Serve",
    items: [
      ["Retail & E-Commerce", "retail-ecommerce"],
      ["Education & EdTech", "education-edtech"],
      ["Healthcare & Life Sciences", "healthcare-life-sciences"],
      ["Real Estate & Construction", "real-estate-construction"],
      [
        "Professional & Business Services",
        "professional_and_business_services",
      ],
    ],
  },
  {
    title: "Explore More Industries",
    items: [
      ["Manufacturing & Engineering", "manufacturing-engineering"],
      ["Logistics & Supply Chain", "logistics-supply-chain"],
      ["Travel & Hospitality", "travel-hospitality"],
      ["Banking & Financial Services", "banking-financial-services"],
      ["Technology & Telecommunications", "technology-telecommunications"],
    ],
  },
];

const SolutionsDropdown = ({ mobile = false, onNavigate }) => (
  <div
    className={
      mobile
        ? "space-y-3 rounded-lg bg-white p-4"
        : "grid min-h-130 grid-cols-[28%_1fr] bg-white text-black shadow-xl 2xl:min-h-162"
    }
  >
    {mobile ? (
      <Link
        to="/solutions"
        onClick={onNavigate}
        className="font-semibold text-[#182b4e] hover:underline"
      >
        All Industries →
      </Link>
    ) : (
      <aside className="bg-[#f3f3f3] p-8 2xl:p-14">
        <Link
          to="/solutions"
          onClick={onNavigate}
          className="text-2xl font-medium hover:underline"
        >
          Industries
        </Link>
        <img
          src={heroSlide2}
          alt=""
          className="mt-8 aspect-3/2 w-full object-cover"
        />
        <h3 className="mt-7 text-lg font-medium leading-relaxed 2xl:text-xl">
          Industry expertise. Real business impact.
        </h3>
        <p className="mt-3 text-sm leading-6 text-[#304971]">Technology tailored to the challenges of your industry.</p>
        <Button
          to="/solutions"
          onClick={onNavigate}
          variant="text"
          className="mt-7  hover:underline"
        >
          EXPLORE INDUSTRIES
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
      {sectors.map((sector) => (
        <div key={sector.title}>
          <h3 className="text-base font-medium text-[#182b4e] 2xl:text-lg">
            {sector.title}
          </h3>
          <ul className="mt-2 space-y-1.5 xl:mt-3 xl:space-y-2">
            {sector.items.map(([label, slug]) => (
              <li key={slug}>
                <Link
                  to={`/solutions/${slug}`}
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

export default SolutionsDropdown;
