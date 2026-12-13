import { useEffect, useRef } from "react";
import { X, MapPin, BriefcaseBusiness, Heart, ArrowUpRight } from "lucide-react";
import { contactEmail } from "../../../config/contact";
import Button from "../../../components/Button";
import RoleIcon from "./RoleIcon";

export default function JobDetails({ role, saved, onSave, onClose }) {
    const dialogRef = useRef(null);
    useEffect(() => {
        if (!role) return;
        const dialog = dialogRef.current;
        const previousOverflow = document.body.style.overflow;
        const previousGutter = document.documentElement.style.scrollbarGutter;
        const previousFocus = document.activeElement;
        dialog.showModal();
        document.documentElement.style.scrollbarGutter = "stable";
        document.body.style.overflow = "hidden";
        return () => {
            dialog.close();
            document.body.style.overflow = previousOverflow;
            document.documentElement.style.scrollbarGutter = previousGutter;
            if (previousFocus?.isConnected) previousFocus.focus({ preventScroll: true });
        };
    }, [role]);

    const emailLink = role ? `mailto:${contactEmail}?subject=${encodeURIComponent(`Career interest: ${role.title}`)}&body=${encodeURIComponent(`Hello Ignotec team,\n\nI would like to introduce myself for future opportunities related to ${role.title}.\n\nName:\nPortfolio / LinkedIn:\nRelevant experience:\n\nI have attached my CV for your consideration.\n`)}` : "";

    return <dialog ref={dialogRef} aria-labelledby="career-role-title" onCancel={(event) => { event.preventDefault(); onClose(); }} onClick={(event) => { if (event.target === event.currentTarget) onClose(); }} className="m-auto max-h-[calc(100dvh_-_2rem)] w-[calc(100%_-_2rem)] max-w-2xl overflow-y-auto rounded-3xl border-0 bg-white p-0 text-slate-700 shadow-2xl backdrop:bg-slate-950/60 backdrop:backdrop-blur-sm">
        {role && <div className="p-6 sm:p-9">
            <div className="flex items-start justify-between gap-4"><RoleIcon role={role} /><button type="button" onClick={onClose} autoFocus aria-label="Close role details" className="flex size-10 cursor-pointer items-center justify-center rounded-full bg-slate-100 hover:bg-slate-200 focus-visible:outline-2 focus-visible:outline-purple-600"><X aria-hidden="true" className="size-5" /></button></div>
            <p className="mt-5 text-xs font-medium uppercase tracking-wider text-purple-700">{role.department} / Role preview</p>
            <h2 id="career-role-title" className="mt-2 text-2xl leading-tight font-semibold text-slate-950 sm:text-3xl">{role.title}</h2>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-500"><span className="inline-flex items-center gap-1.5"><MapPin className="size-3.5" aria-hidden="true" />{role.city}, {role.country} / {role.mode}</span><span className="inline-flex items-center gap-1.5"><BriefcaseBusiness className="size-3.5" aria-hidden="true" />{role.type} / {role.level}</span></div>
            <p className="mt-6 rounded-xl bg-sky-50 px-4 py-3 text-xs leading-6 text-sky-900">This profile describes a potential role, not an active vacancy. You're welcome to introduce yourself for future opportunities.</p>
            <p className="mt-6 text-sm leading-7">{role.overview}</p>
            {[{ title: "The work you could do", items: role.responsibilities }, { title: "What you would bring", items: role.requirements }].map((section) => <section key={section.title} className="mt-7"><h3 className="text-base font-semibold text-slate-950">{section.title}</h3><ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 marker:text-purple-400">{section.items.map((item) => <li key={item}>{item}</li>)}</ul></section>)}
            <div className="mt-6 flex flex-wrap gap-2">{role.skills.map((skill) => <span key={skill} className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">{skill}</span>)}</div>
            <div className="mt-8 flex flex-col gap-3 border-t border-slate-100 pt-6 sm:flex-row"><Button href={emailLink} variant="outline" icon={ArrowUpRight}>Introduce yourself</Button><button type="button" onClick={() => onSave(role.id)} aria-pressed={saved} className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-slate-200 px-5 py-3 text-sm hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-purple-600"><Heart aria-hidden="true" className={`size-4 ${saved ? "fill-purple-600 text-purple-600" : ""}`} />{saved ? "Saved" : "Save role"}</button></div>
            <p className="mt-4 text-xs leading-6 text-slate-400">Opens your email app. Include your portfolio and attach your CV before sending to {contactEmail}.</p>
        </div>}
    </dialog>;
}
