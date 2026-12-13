import { ArrowUpRight, Heart, MapPin } from "lucide-react";
import RoleIcon from "./RoleIcon";

export default function JobCard({ role, saved, onSave, onView }) {
    return <article className="group flex min-w-0 flex-col rounded-2xl border border-white bg-white p-5 shadow-sm shadow-slate-900/[0.02] transition duration-200 hover:-translate-y-1 hover:border-sky-200 hover:shadow-lg hover:shadow-slate-900/5 motion-reduce:transform-none motion-reduce:transition-none">
        <div className="flex items-start gap-3">
            <RoleIcon role={role} />
            <div className="min-w-0 flex-1"><h3 className="text-sm leading-6 font-semibold text-slate-950"><button type="button" onClick={() => onView(role)} className="cursor-pointer text-left hover:text-purple-700 focus-visible:underline">{role.title}</button></h3><p className="mt-0.5 text-[11px] leading-5 text-slate-400">Ignotec / {role.department}</p></div>
            <button type="button" onClick={() => onSave(role.id)} aria-label={`${saved ? "Unsave" : "Save"} ${role.title}`} aria-pressed={saved} className={`-mt-1 -mr-1 flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-purple-600 ${saved ? "bg-purple-50 text-purple-600" : "text-slate-400 hover:bg-slate-50 hover:text-purple-600"}`}><Heart aria-hidden="true" className={`size-[18px] ${saved ? "fill-current" : ""}`} strokeWidth={1.5} /></button>
        </div>
        <div className="mt-5 flex flex-wrap gap-1.5 text-[10px] font-medium leading-5"><span className="rounded-md bg-purple-50 px-2 text-purple-800">{role.level}</span><span className="rounded-md bg-emerald-50 px-2 text-emerald-800">{role.type}</span><span className="rounded-md bg-orange-50 px-2 text-orange-800">{role.mode}</span></div>
        <p className="mt-4 flex-1 text-xs leading-6 text-slate-600">{role.summary}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">{role.skills.slice(0, 2).map((skill) => <span key={skill} className="rounded border border-slate-100 px-1.5 py-0.5 text-[10px] text-slate-400">{skill}</span>)}</div>
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4"><p className="inline-flex items-center gap-1 text-[11px] text-slate-500"><MapPin aria-hidden="true" className="size-3" />{role.city}</p><button type="button" onClick={() => onView(role)} aria-label={`View ${role.title} role`} className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-slate-900 hover:text-purple-700 focus-visible:underline">View role<ArrowUpRight aria-hidden="true" className="size-3.5" /></button></div>
    </article>;
}
