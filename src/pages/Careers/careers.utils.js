export const emptyCareerFilters = { types: [], levels: [], modes: [], departments: [] };
export const savedRolesKey = "ignotec-saved-career-roles";

export function validSavedRoles(value, roles) {
    if (!Array.isArray(value)) return [];
    const ids = new Set(roles.map((role) => role.id));
    return [...new Set(value.filter((id) => typeof id === "string" && ids.has(id)))];
}

export function filterCareerRoles(roles, { query = "", location = "", filters = emptyCareerFilters, savedOnly = false, saved = [], sort = "recommended" } = {}) {
    const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const place = location.trim().toLowerCase();
    const result = roles.filter((role) => {
        const text = `${role.title} ${role.department} ${role.summary} ${role.skills.join(" ")}`.toLowerCase();
        return terms.every((term) => text.includes(term))
            && (!place || `${role.city} ${role.country} ${role.mode}`.toLowerCase().includes(place))
            && (!filters.types.length || filters.types.includes(role.type))
            && (!filters.levels.length || filters.levels.includes(role.level))
            && (!filters.modes.length || filters.modes.includes(role.mode))
            && (!filters.departments.length || filters.departments.includes(role.department))
            && (!savedOnly || saved.includes(role.id));
    });
    if (sort === "title") result.sort((a, b) => a.title.localeCompare(b.title));
    if (sort === "level") {
        const rank = { "Entry level": 0, Intermediate: 1, Senior: 2 };
        result.sort((a, b) => rank[a.level] - rank[b.level] || a.title.localeCompare(b.title));
    }
    return result;
}
