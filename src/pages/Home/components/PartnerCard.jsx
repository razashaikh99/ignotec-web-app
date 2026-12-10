import { FaReact, FaNodeJs, FaPython } from "react-icons/fa6";
import { SiNextdotjs, SiDotnet, SiPostgresql, SiShopify } from "react-icons/si";
import { VscAzure } from "react-icons/vsc";

const technologyIcons = { react: FaReact, nextjs: SiNextdotjs, nodejs: FaNodeJs, python: FaPython, dotnet: SiDotnet, postgresql: SiPostgresql, azure: VscAzure, shopify: SiShopify };

const PartnerCard = ({ partner }) => {
    const Icon = technologyIcons[partner.icon];
    return (
        <div className="flex h-28 items-center justify-center rounded-2xl bg-white p-5 shadow-sm sm:h-31 sm:p-6" title={partner.name}>
            {Icon ? <Icon role="img" aria-label={partner.name} className="size-16" style={{ color: partner.color }} /> : (
                <img src={partner.image} alt={partner.name} loading="lazy" className="max-h-16 w-full max-w-50 object-contain" />
            )}
        </div>
    );
};

export default PartnerCard;
