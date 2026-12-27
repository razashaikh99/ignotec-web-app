import ErrorText from "../ErrorText";
import Text from "../Text";
import InputField from "../InputField";
import useFooter from "./index.function";
import { Link } from "react-router-dom";
import { Mail } from "lucide-react";
import { FaLinkedinIn, FaFacebookF, FaInstagram, FaPinterestP, FaBehance, FaXTwitter } from "react-icons/fa6";
import { contactEmail, socialLinks } from "../../config/contact";
import Button from "../Button";

import { serviceMenuGroups } from "../../config/serviceMenu";
import { footerColumns, legalLinks } from "../../config/footer";

const SocialIcon = ({ name }) => {
    const icons = {
        LinkedIn: FaLinkedinIn,
        Facebook: FaFacebookF,
        Instagram: FaInstagram,
        Pinterest: FaPinterestP,
        Behance: FaBehance,
        X: FaXTwitter,
    };
    const Icon = icons[name];
    return <Icon aria-hidden="true" size={20} className="shrink-0" />;
};

const FooterLinks = ({ links }) => (
    <ul className="space-y-1.5 text-sm leading-6 sm:space-y-2">
        {links.map(([label, path]) => (
            <li key={label}>
                <Link to={path} className="transition-colors hover:text-purple-700 focus-visible:underline">
                    {label}
                </Link>
            </li>
        ))}
    </ul>
);

const Footer = () => {
    const { id, email, error, status, subscribe, updateEmail } = useFooter();

    return (
        <footer className="bg-footer-background text-black">
            <div className="mx-auto max-w-480 px-6 pt-14 pb-10 lg:px-11 lg:pt-16">
                <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2 sm:gap-y-7 xl:grid-cols-5">
                    <div className="sm:col-span-2">
                        <Text as="h2" className="mb-2 text-lg font-semibold sm:mb-4">
                            Services
                        </Text>
                        <div className="grid gap-6 sm:grid-cols-2 xl:gap-8">
                            {[serviceMenuGroups.slice(0, 2), serviceMenuGroups.slice(2)].map(
                                (groups, index) => (
                                    <div key={index} className="space-y-6">
                                        {groups.map((group) => (
                                            <div key={group.title}>
                                                <Text as="h3" className="mb-2 text-sm font-semibold">
                                                    {group.title}
                                                </Text>
                                                <FooterLinks
                                                    links={group.items.map(([label, slug]) => [
                                                        label,
                                                        `/services/${slug}`,
                                                    ])}
                                                />
                                            </div>
                                        ))}
                                    </div>
                                ),
                            )}
                        </div>
                    </div>
                    {footerColumns.map(({ title, links, groups }) => (
                        <div key={title}>
                            <Text as="h2" className="mb-2 text-lg font-semibold sm:mb-4">
                                {title}
                            </Text>
                            {groups ? (
                                <div className="space-y-6">
                                    {groups.map((group) => (
                                        <div key={group.title}>
                                            <Text as="h3" className="mb-2 text-sm font-semibold">
                                                {group.title}
                                            </Text>
                                            <FooterLinks
                                                links={group.items.map(([label, path]) => [
                                                    label,
                                                    path.startsWith("/") ? path : `/industries/${path}`,
                                                ])}
                                            />
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <FooterLinks links={links} />
                            )}
                        </div>
                    ))}
                </div>
                <div className="mt-14 flex flex-col justify-between gap-8 lg:mt-20 lg:flex-row lg:items-end">
                    <div className="w-full max-w-120">
                        <Text as="h2" className="text-lg font-semibold">
                            Subscribe
                        </Text>
                        <Text className="mt-1 text-sm leading-6">
                            Stay updated on how future of technology is shaping.
                        </Text>
                        <form onSubmit={subscribe} noValidate className="mt-5">
                            <label htmlFor={`${id}-email`} className="sr-only">
                                Email address for newsletter
                            </label>
                            <div className="flex flex-col gap-3 sm:flex-row">
                                <InputField
                                    id={`${id}-email`}
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    value={email}
                                    onChange={updateEmail}
                                    placeholder="Enter your email here"
                                    aria-invalid={Boolean(error)}
                                    aria-describedby={error ? `${id}-error` : undefined}
                                    className={`min-w-0 flex-1 rounded-full border bg-newsletter-background px-4 py-3 text-sm outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-200 ${error ? "border-red-500" : "border-gray-500"}`}
                                />
                                <Button type="submit" variant="subtle" showArrow={false}>
                                    Submit
                                </Button>
                            </div>
                            <ErrorText id={`${id}-error`} role="alert" className="mt-2 text-xs text-red-600">
                                {error}
                            </ErrorText>
                            {status && (
                                <Text role="status" className="mt-2 text-xs text-green-700">
                                    {status}
                                </Text>
                            )}
                        </form>
                    </div>
                    <div className="flex flex-wrap items-center gap-3" aria-label="Social links">
                        <a
                            href={`mailto:${contactEmail}`}
                            aria-label={`Email ${contactEmail}`}
                            title={contactEmail}
                            className="flex size-11 items-center justify-center rounded-full bg-social-background text-social-ink transition-colors hover:bg-purple-700 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4"
                        >
                            <Mail aria-hidden="true" className="size-5" />
                        </a>
                        {socialLinks.map(({ name, href }) => (
                            <a
                                key={name}
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${name} (opens in a new tab)`}
                                className="flex size-11 items-center justify-center rounded-full bg-social-background text-social-ink transition-colors hover:bg-purple-700 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4"
                            >
                                <SocialIcon name={name} />
                            </a>
                        ))}
                    </div>
                </div>
            </div>
            <div className="border-t border-gray-200 bg-footer-legal">
                <div className="mx-auto flex max-w-480 flex-col items-start justify-between gap-5 px-6 py-7 text-sm tracking-wide text-footer-ink lg:flex-row lg:items-center lg:px-11">
                    <div className="flex flex-wrap gap-x-8 gap-y-3">
                        {legalLinks.map(([label, path]) => (
                            path.endsWith(".xml") ? <a key={path} href={path} className="transition-colors hover:text-purple-700">{label}</a> : <Link key={path} to={path} className="transition-colors hover:text-purple-700">{label}</Link>
                        ))}
                    </div>
                    <Text>© {new Date().getFullYear()} Ignotec. All Rights Reserved.</Text>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
