import { useId, useRef, useState } from "react";
import { getCountries } from "libphonenumber-js/max";
import {
    validateContact,
    createContactPayload,
} from "../../validations_schemas/contact_validation_schema.js";

const countryNames = new Intl.DisplayNames(["en"], { type: "region" });
const countries = getCountries()
    .map((value) => ({ value, label: countryNames.of(value) }))
    .sort((a, b) => a.label.localeCompare(b.label));
const initialValues = {
    firstName: "",
    lastName: "",
    phone: "",
    country: "",
    email: "",
    message: "",
    termsAccepted: false,
};

export default function useContactSection() {
    const id = useId();
    const formRef = useRef(null);
    const countryRef = useRef(null);
    const [values, setValues] = useState(initialValues);
    const [errors, setErrors] = useState({});
    const [status, setStatus] = useState("");
    const update = (name, value) => {
        const next = { ...values, [name]: value };
        setValues(next);
        setStatus("");
        setErrors((previous) => {
            const checked = validateContact(next);
            const result = { ...previous };
            for (const field of Object.keys(previous)) {
                if (checked[field]) result[field] = checked[field];
                else delete result[field];
            }
            return result;
        });
    };
    const onBlur = (name) => {
        const error = validateContact(values)[name];
        setErrors((previous) => ({ ...previous, [name]: error }));
    };
    const submit = (event) => {
        event.preventDefault();
        const checked = validateContact(values);
        setErrors(checked);
        setStatus("");
        const first = Object.keys(checked)[0];
        if (first) {
            if (first === "country") countryRef.current?.focus();
            else formRef.current.elements.namedItem(first)?.focus();
            return;
        }
        try {
            console.log(
                "Contact enquiry payload:",
                createContactPayload(values, countryNames.of(values.country)),
            );
            setStatus("Your enquiry has been validated and logged for preview.");
        } catch {
            setErrors((previous) => ({ ...previous, submit: "Something went wrong. Please try again." }));
        }
    };

    return { id, formRef, countryRef, countries, values, errors, status, update, onBlur, submit };
}
