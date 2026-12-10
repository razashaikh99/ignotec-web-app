import Select from "react-select";

const styles = {
    control: (base, state) => ({ ...base, minHeight: 48, borderRadius: 999, paddingLeft: 8, paddingRight: 8, cursor: "pointer", fontSize: 14, borderColor: state.isFocused ? "#a855f7" : "#e2e8f0", boxShadow: state.isFocused ? "0 0 0 2px #f3e8ff" : "0 1px 2px #0000000d", ":hover": { borderColor: "#cbd5e1" } }),
    menu: (base) => ({ ...base, marginTop: 10, borderRadius: 16, border: "1px solid #e2e8f0", overflow: "hidden", padding: 6, zIndex: 30, boxShadow: "0 12px 30px #0f172a14" }),
    menuList: (base) => ({ ...base, paddingTop: 6, paddingBottom: 6 }),
    option: (base, state) => ({ ...base, cursor: "pointer", borderRadius: 10, padding: "10px 12px", fontSize: 14, color: state.isSelected ? "#6b21a8" : "#334155", backgroundColor: state.isSelected ? "#f3e8ff" : state.isFocused ? "#f8fafc" : "white", ":active": { backgroundColor: "#f3e8ff" } }),
    indicatorSeparator: () => ({ display: "none" }),
    dropdownIndicator: (base) => ({ ...base, padding: 8, color: "#64748b" }),
    singleValue: (base) => ({ ...base, color: "#334155" }),
};

const BlogFilterSelect = ({ id, label, placeholder, options, value, onChange }) => {
    const choices = [{ value: "", label: placeholder }, ...options.map((option) => ({ value: option, label: option }))];
    return (
        <div className="min-w-0 lg:w-44">
            <label className="sr-only" htmlFor={id}>{label}</label>
            <Select inputId={id} instanceId={id} options={choices} value={choices.find((choice) => choice.value === value)}
                onChange={(option) => onChange(option?.value || "")} isSearchable={false} styles={styles} />
        </div>
    );
};

export default BlogFilterSelect;
