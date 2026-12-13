import { useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { careerRoles } from "../../config/careers";
import usePageSetup from "../../utils/usePageSetup";
import { emptyCareerFilters, filterCareerRoles, savedRolesKey, validSavedRoles } from "./careers.utils";

export default function useCareers() {
    usePageSetup("Careers | Ignotec");
    const [params, setParams] = useSearchParams();
    const [draft, setDraft] = useState({ query: "", location: "" });
    const [search, setSearch] = useState({ query: "", location: "" });
    const [filters, setFilters] = useState(emptyCareerFilters);
    const [savedOnly, setSavedOnly] = useState(false);
    const [sort, setSort] = useState("recommended");
    const [saved, setSaved] = useState(() => {
        try { return validSavedRoles(JSON.parse(localStorage.getItem(savedRolesKey)), careerRoles); }
        catch { return []; }
    });
    const [saveNotice, setSaveNotice] = useState("");
    const resultsRef = useRef(null);
    const selectedRole = careerRoles.find((role) => role.id === params.get("role"));
    const roles = filterCareerRoles(careerRoles, { ...search, filters, savedOnly, saved, sort });
    const filterCount = Object.values(filters).reduce((count, values) => count + values.length, 0);
    const hasFilters = Boolean(filterCount || search.query || search.location);

    const submitSearch = (event) => {
        event.preventDefault();
        setSearch({ query: draft.query.trim(), location: draft.location.trim() });
        requestAnimationFrame(() => {
            resultsRef.current?.scrollIntoView({ behavior: "instant", block: "start" });
            resultsRef.current?.focus({ preventScroll: true });
        });
    };
    const toggleFilter = (group, value) => setFilters((previous) => ({
        ...previous,
        [group]: previous[group].includes(value) ? previous[group].filter((item) => item !== value) : [...previous[group], value],
    }));
    const clearFilters = () => {
        setFilters(emptyCareerFilters);
        setDraft({ query: "", location: "" });
        setSearch({ query: "", location: "" });
    };
    const toggleSaved = (id) => {
        const next = saved.includes(id) ? saved.filter((item) => item !== id) : [...saved, id];
        setSaved(next);
        try { localStorage.setItem(savedRolesKey, JSON.stringify(next)); setSaveNotice(""); }
        catch { setSaveNotice("Saved for this visit. Your browser could not store your list for next time."); }
    };
    const openRole = (role) => {
        const next = new URLSearchParams(params);
        next.set("role", role.id);
        setParams(next, { preventScrollReset: true });
    };
    const closeRole = () => {
        const next = new URLSearchParams(params);
        next.delete("role");
        setParams(next, { replace: true, preventScrollReset: true });
    };

    return { draft, setDraft, submitSearch, roles, filters, toggleFilter, clearFilters, filterCount, hasFilters,
        saved, savedOnly, setSavedOnly, toggleSaved, saveNotice, sort, setSort, resultsRef, selectedRole, openRole, closeRole };
}
