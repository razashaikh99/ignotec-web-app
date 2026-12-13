import { useId } from "react";
import { careersContent, careerRoles } from "../../../config/careers";

const groups = [
    { key: "types", title: "Job type", field: "type" },
    { key: "modes", title: "Workplace", field: "mode" },
    { key: "levels", title: "Experience level", field: "level" },
    { key: "departments", title: "Teams", field: "department" },
];

export default function CareerFilters({ filters, onToggle, onClear, hasFilters }) {
    const id = useId();
    return <div>
        <div className="mb-6 flex items-center justify-between gap-4"><h3 className="text-sm font-semibold text-slate-950">Filter roles</h3><button type="button" onClick={onClear} disabled={!hasFilters} className="cursor-pointer text-xs font-medium text-purple-700 hover:underline disabled:cursor-default disabled:text-slate-400">Clear all</button></div>
        <div className="space-y-7">{groups.map((group) => <fieldset key={group.key}>
            <legend className="mb-3 text-xs font-semibold text-slate-900">{group.title}</legend>
            <div className="space-y-2.5">{careersContent[group.key].map((value, index) => {
                const count = careerRoles.filter((role) => role[group.field] === value).length;
                return <label key={value} htmlFor={`${id}-${group.key}-${index}`} className="flex min-h-6 cursor-pointer items-center gap-2.5 text-xs leading-5 text-slate-600 hover:text-slate-950">
                    <input id={`${id}-${group.key}-${index}`} type="checkbox" checked={filters[group.key].includes(value)} onChange={() => onToggle(group.key, value)} className="size-3.5 shrink-0 cursor-pointer rounded accent-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-600" />
                    <span>{value}</span><span aria-hidden="true" className="ml-auto text-[11px] text-slate-400">{count}</span>
                </label>;
            })}</div>
        </fieldset>)}</div>
    </div>;
}
