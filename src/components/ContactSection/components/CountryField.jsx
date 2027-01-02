import Select from "react-select";
import ErrorText from "../../ErrorText";

const flagAssets = import.meta.glob("/node_modules/country-flag-icons/3x2/*.svg", {
    eager: true,
    query: "?url&no-inline",
    import: "default",
});

const CountryField = ({ id, inputRef, countries, value, error, onChange, onBlur, disabled = false }) => (
    <div>
        <label htmlFor={id} className="mb-2 block text-sm font-medium text-slate-900">
            Country <span className="text-red-500">*</span>
        </label>
        <Select
            ref={inputRef}
            inputId={id}
            instanceId={`${id}-select`}
            name="country"
            options={countries}
            value={countries.find((country) => country.value === value) || null}
            placeholder="Search or select country"
            isSearchable
            isDisabled={disabled}
            onChange={(option) => onChange(option?.value || "")}
            onBlur={onBlur}
            aria-required="true"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `${id}-error` : undefined}
            formatOptionLabel={(option) => (
                <span className="flex items-center gap-3">
                    <img
                        alt=""
                        loading="lazy"
                        width="24"
                        height="16"
                        src={flagAssets[`/node_modules/country-flag-icons/3x2/${option.value}.svg`]}
                        className="h-4 w-6 shrink-0 rounded-sm object-cover"
                    />
                    {option.label}
                </span>
            )}
            styles={{
                control: (base, state) => ({
                    ...base,
                    minHeight: 50,
                    borderRadius: 999,
                    paddingInline: 12,
                    fontSize: 14,
                    borderColor: error ? "#ef4444" : state.isFocused ? "#a855f7" : "#cbd5e1",
                    boxShadow: state.isFocused ? "0 0 0 4px #f3e8ff" : "none",
                }),
                menu: (base) => ({ ...base, zIndex: 30, borderRadius: 16, overflow: "hidden" }),
                option: (base, state) => ({
                    ...base,
                    fontSize: 14,
                    color: "#0f172a",
                    backgroundColor: state.isSelected ? "#e9d5ff" : state.isFocused ? "#faf5ff" : "white",
                }),
            }}
        />
        <ErrorText id={`${id}-error`} className="mt-2 text-xs leading-5 text-red-600">
            {error}
        </ErrorText>
    </div>
);

export default CountryField;
