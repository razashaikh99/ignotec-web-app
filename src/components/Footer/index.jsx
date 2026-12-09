import { useId, useState } from "react";
import { Link } from "react-router-dom";
import { Mail } from "lucide-react";
import { FaLinkedinIn, FaFacebookF, FaInstagram, FaPinterestP, FaBehance, FaXTwitter } from "react-icons/fa6";
import { contactEmail, socialLinks } from "../../config/contact";
import Button from "../Button";

import { serviceMenuGroups } from "../../config/serviceMenu";
import { industryMenuGroups } from "../../config/industryMenu";
import { insightMenuGroups } from "../../config/insightMenu";

const columns = [
    { title: "Industries", groups: industryMenuGroups },
    { title: "Insights", groups: insightMenuGroups },
    { title: "Quick Links", links: [["Start Here", "/"], ["Who we are", "/about"], ["Career", "/careers"], ["Blogs", "/insights/blogs"], ["Gizmo", "/gizmo"], ["Connect With Us", "/contact"]] },
];
const legal = [["Privacy Policy", "/privacy-policy"], ["Terms & Conditions", "/terms"], ["Sitemap", "/sitemap"], ["Cookie Policy", "/cookie-policy"]];

const SocialIcon = ({ name }) => {
    const icons = { LinkedIn: FaLinkedinIn, Facebook: FaFacebookF, Instagram: FaInstagram, Pinterest: FaPinterestP, Behance: FaBehance, X: FaXTwitter };
    const Icon = icons[name];
    return <Icon aria-hidden="true" size={20} className="shrink-0" />;
};

const FooterLinks = ({ links }) => (
    <ul className="space-y-1.5 text-sm leading-6 sm:space-y-2">
        {links.map(([label, path]) => <li key={label}><Link to={path} className="transition-colors hover:text-purple-700 focus-visible:underline">{label}</Link></li>)}
    </ul>
);

const Footer = () => {
    const id = useId();
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");
    const [status, setStatus] = useState("");
    const subscribe = (event) => {
        event.preventDefault();
        const value = email.trim();
        if (!value || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) || value.length > 254) {
            setError("Please enter a valid email address.");
            setStatus("");
            event.currentTarget.elements.namedItem("email").focus();
            return;
        }
        console.log("Newsletter subscription payload:", { email: value });
        setError("");
        setStatus("Email validated and logged for preview.");
    };

    return (
        <footer className="bg-[#ededed] text-black">
            <div className="mx-auto max-w-480 px-6 pt-14 pb-10 lg:px-11 lg:pt-16">
                <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2 sm:gap-y-7 xl:grid-cols-5">
                    <div className="sm:col-span-2">
                        <h2 className="mb-2 text-lg font-semibold sm:mb-4">Services</h2>
                        <div className="grid gap-6 sm:grid-cols-2 xl:gap-8">
                            {[serviceMenuGroups.slice(0, 2), serviceMenuGroups.slice(2)].map((groups, index) => (
                                <div key={index} className="space-y-6">
                                    {groups.map((group) => (
                                        <div key={group.title}>
                                            <h3 className="mb-2 text-sm font-semibold">{group.title}</h3>
                                            <FooterLinks links={group.items.map(([label, slug]) => [label, `/services/${slug}`])} />
                                        </div>
                                    ))}
                                </div>
                            ))}
                        </div>
                    </div>
                    {columns.map(({ title, links, groups }) => (
                        <div key={title}>
                            <h2 className="mb-2 text-lg font-semibold sm:mb-4">{title}</h2>
                            {groups ? (
                                <div className="space-y-6">
                                    {groups.map((group) => (
                                        <div key={group.title}>
                                            <h3 className="mb-2 text-sm font-semibold">{group.title}</h3>
                                            <FooterLinks links={group.items.map(([label, path]) => [label, path.startsWith("/") ? path : `/solutions/${path}`])} />
                                        </div>
                                    ))}
                                </div>
                            ) : <FooterLinks links={links} />}
                        </div>
                    ))}
                </div>
                <div className="mt-14 flex flex-col justify-between gap-8 lg:mt-20 lg:flex-row lg:items-end">
                    <div className="w-full max-w-120">
                        <h2 className="text-lg font-semibold">Subscribe</h2>
                        <p className="mt-1 text-sm leading-6">Stay updated on how future of technology is shaping.</p>
                        <form onSubmit={subscribe} noValidate className="mt-5">
                            <label htmlFor={`${id}-email`} className="sr-only">Email address for newsletter</label>
                            <div className="flex flex-col gap-3 sm:flex-row">
                                <input id={`${id}-email`} name="email" type="email" autoComplete="email" value={email} onChange={(event) => { setEmail(event.target.value); setError(""); setStatus(""); }} placeholder="Enter your email here"
                                    aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} className={`min-w-0 flex-1 rounded-full border bg-[#e3e3e3] px-4 py-3 text-sm outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-200 ${error ? "border-red-500" : "border-gray-500"}`} />
                                <Button type="submit" variant="subtle" showArrow={false}>Submit</Button>
                            </div>
                            {error && <p id={`${id}-error`} role="alert" className="mt-2 text-xs text-red-600">{error}</p>}
                            {status && <p role="status" className="mt-2 text-xs text-green-700">{status}</p>}
                        </form>
                    </div>
                    <div className="flex flex-wrap items-center gap-3" aria-label="Social links">
                        <a href={`mailto:${contactEmail}`} aria-label={`Email ${contactEmail}`} title={contactEmail} className="flex size-11 items-center justify-center rounded-full bg-[#d9d9d9] text-[#383838] transition-colors hover:bg-purple-700 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4">
                            <Mail aria-hidden="true" className="size-5" />
                        </a>
                        {socialLinks.map(({ name, href }) => <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${name} (opens in a new tab)`} className="flex size-11 items-center justify-center rounded-full bg-[#d9d9d9] text-[#383838] transition-colors hover:bg-purple-700 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4">
                            <SocialIcon name={name} />
                        </a>)}
                    </div>
                </div>
            </div>
            <div className="border-t border-gray-200 bg-[#eef0f2]">
                <div className="mx-auto flex max-w-360 flex-col items-start justify-between gap-5 px-6 py-7 text-sm tracking-wide text-[#626873] lg:flex-row lg:items-center lg:px-14">
                    <div className="flex flex-wrap gap-x-8 gap-y-3">{legal.map(([label, path]) => <Link key={path} to={path} className="transition-colors hover:text-purple-700">{label}</Link>)}</div>
                    <p>© {new Date().getFullYear()} Ignotec. All Rights Reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
