import ErrorText from "../ErrorText";

const InputField = ({ as: Element = "input", id, label, error, ...props }) => {
    if (!label) return <Element id={id} {...props} />;

    return (
        <div>
            <label htmlFor={id} className="mb-2 block text-sm font-medium text-slate-900">
                {label}
                {props.required && <span className="text-red-500"> *</span>}
            </label>
            <Element
                id={id}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? `${id}-error` : undefined}
                {...props}
            />
            <ErrorText id={`${id}-error`} className="mt-2 text-xs leading-5 text-red-600">
                {error}
            </ErrorText>
        </div>
    );
};

export default InputField;
