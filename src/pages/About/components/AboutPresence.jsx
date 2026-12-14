import { useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Globe2, Network, Users, ArrowRight, Mail } from "lucide-react";
import SectionContainer from "../../../components/SectionContainer";
import { aboutPage } from "../../../config/aboutPage";

const icons = { globe: Globe2, network: Network, people: Users };
export default function AboutPresence() {
    const { presence } = aboutPage;
    const [active, setActive] = useState(0);
    const id = useId();
    const tabsRef = useRef(null);
    const keys = (event, index) => {
        const next = event.key === "ArrowRight" ? (index + 1) % presence.tabs.length : event.key === "ArrowLeft" ? (index - 1 + presence.tabs.length) % presence.tabs.length : event.key === "Home" ? 0 : event.key === "End" ? presence.tabs.length - 1 : undefined;
        if (next === undefined) return;
        event.preventDefault(); setActive(next); tabsRef.current.querySelectorAll('[role="tab"]')[next].focus();
    };
    return <section id="global-presence" className="about-section bg-white pb-16 lg:pb-24"><SectionContainer>
        <div data-service-reveal className="max-w-3xl"><p className="about-eyebrow">{presence.label}</p><h2 className="mt-4 text-3xl leading-tight font-normal tracking-tight text-slate-700 sm:text-4xl">{presence.title}</h2><p className="mt-5 max-w-2xl text-sm leading-7 text-slate-500 lg:text-base lg:leading-8">{presence.description}</p></div>
        <div ref={tabsRef} role="tablist" aria-label="Connect with Ignotec" className="mt-10 grid grid-cols-3 border border-slate-200">{presence.tabs.map((tab, index) => { const Icon = icons[tab.icon]; return <button key={tab.id} type="button" role="tab" id={`${id}-tab-${index}`} aria-controls={`${id}-panel-${index}`} aria-selected={active === index} tabIndex={active === index ? 0 : -1} onKeyDown={(event) => keys(event, index)} onClick={() => setActive(index)} className={`about-presence-tab flex min-w-0 cursor-pointer flex-col items-start justify-between gap-8 border-l border-slate-200 p-3 text-left first:border-l-0 sm:p-6 lg:p-8 ${active === index ? "bg-gradient-to-br from-purple-50 to-amber-50 text-purple-700" : "bg-slate-50 text-slate-600 hover:bg-slate-100"}`}><span className="text-xs leading-5 font-medium sm:text-base">{tab.title}</span><Icon aria-hidden="true" strokeWidth={0.7} className="mx-auto size-16 text-slate-400 sm:size-24 lg:size-32" /></button>; })}</div>
        {presence.tabs.map((tab, index) => <div key={tab.id} role="tabpanel" id={`${id}-panel-${index}`} aria-labelledby={`${id}-tab-${index}`} hidden={active !== index} tabIndex={0} className="border-x border-b border-slate-200 p-6 focus-visible:outline-2 focus-visible:outline-purple-600 sm:p-9"><div className="grid gap-8 md:grid-cols-[1.5fr_1fr] md:gap-16"><div><h3 className="text-xl font-medium text-slate-800 sm:text-2xl">{tab.heading}</h3><p className="mt-4 max-w-2xl text-sm leading-7 text-slate-500">{tab.description}</p><Link to={tab.path} className="mt-5 inline-flex items-center gap-2 text-xs font-medium uppercase text-purple-700 hover:underline">{tab.linkLabel}<ArrowRight aria-hidden="true" className="size-3" /></Link></div><div><p className="about-eyebrow">{presence.emailLabel}</p><a href={`mailto:${presence.email}`} className="mt-3 inline-flex items-center gap-2 text-sm text-slate-700 hover:text-purple-700"><Mail aria-hidden="true" className="size-4" />{presence.email}</a><p className="about-eyebrow mt-6">{presence.socialLabel}</p><ul className="mt-3 flex flex-wrap gap-4">{presence.socialLinks.map((social) => <li key={social.name}><a href={social.href} target="_blank" rel="noopener noreferrer" className="text-xs text-purple-700 hover:underline">{social.name}</a></li>)}</ul></div></div></div>)}
    </SectionContainer></section>;
}
