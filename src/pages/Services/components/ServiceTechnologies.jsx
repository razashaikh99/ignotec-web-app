import { FaReact, FaNodeJs, FaPython, FaWordpress, FaMeta } from "react-icons/fa6";
import { SiNextdotjs, SiPostgresql, SiShopify, SiWoocommerce, SiGoogleads, SiGoogleanalytics, SiFigma, SiDocker } from "react-icons/si";
import { VscAzure } from "react-icons/vsc";
import SectionContainer from "../../../components/SectionContainer";
import { serviceGroups, serviceTechnologies } from "../../../config/servicePageShared";

const icons = { react: FaReact, nodejs: FaNodeJs, python: FaPython, wordpress: FaWordpress, meta: FaMeta, nextjs: SiNextdotjs,
    postgresql: SiPostgresql, shopify: SiShopify, woocommerce: SiWoocommerce, googleads: SiGoogleads, analytics: SiGoogleanalytics,
    figma: SiFigma, docker: SiDocker, azure: VscAzure };

export default function ServiceTechnologies({ page, heading, description }) {
    const group = serviceGroups[page.group];
    return <section aria-labelledby="service-technologies-title" className="bg-white py-14 lg:py-20"><SectionContainer>
        <div data-service-reveal className="mx-auto max-w-4xl text-center"><h2 id="service-technologies-title" className="scroll-mt-32 text-xl leading-snug font-normal text-slate-700 sm:text-2xl lg:text-3xl">{heading || group.technologyHeading}</h2><p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-500">{description || group.technologyDescription}</p></div>
        <ul data-service-reveal className="mx-auto mt-10 flex max-w-5xl flex-wrap items-center justify-center gap-x-10 gap-y-8 sm:gap-x-14 lg:gap-x-16">{page.technologies.map((key) => { const technology = serviceTechnologies[key]; const Icon = icons[key]; return <li key={key} className="flex items-center gap-2.5"><Icon aria-hidden="true" className="size-8 shrink-0 sm:size-10" style={{ color: technology.color }} /><span className="text-sm font-semibold text-slate-600 sm:text-base">{technology.name}</span></li>; })}</ul>
    </SectionContainer></section>;
}
