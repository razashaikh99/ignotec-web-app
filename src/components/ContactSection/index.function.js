import { useEffect, useId, useRef, useState } from "react";
import { getCountries } from "libphonenumber-js/max";
import { validateContact } from "../../validations_schemas/contact_validation_schema.js";
import { contactEnquiry } from "../../services/contactEnquiry.js";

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
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [cooldownSeconds, setCooldownSeconds] = useState(0);
    const websiteRef = useRef(null);
    const pendingRef = useRef(false);
    const mountedRef = useRef(false);
    useEffect(() => {
        mountedRef.current = true;
        const tick = () => setCooldownSeconds(Math.ceil(contactEnquiry.remaining() / 1000));
        tick();
        const timer = window.setInterval(tick, 1000);
        return () => { mountedRef.current = false; window.clearInterval(timer); };
    }, []);
    const update = (name, value) => {
        if (pendingRef.current) return;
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
    const submit = async (event) => {
        event.preventDefault();
        if (pendingRef.current) return;
        const checked = validateContact(values);
        setErrors(checked);
        setStatus("");
        const first = Object.keys(checked)[0];
        if (first) {
            if (first === "country") countryRef.current?.focus();
            else formRef.current.elements.namedItem(first)?.focus();
            return;
        }
        pendingRef.current = true;
        setIsSubmitting(true);
        try {
            await contactEnquiry.submit(values, { website: websiteRef.current?.value || "" });
            if (!mountedRef.current) return;
            setValues({ ...initialValues });
            setErrors({});
            if (websiteRef.current) websiteRef.current.value = "";
            setStatus("Thank you. Your enquiry has been sent successfully. Our team will be in touch.");
        } catch (error) {
            if (mountedRef.current) setErrors((previous) => ({ ...previous, submit: error.message || "We couldn't send your enquiry. Please try again shortly." }));
        } finally {
            pendingRef.current = false;
            if (mountedRef.current) {
                setIsSubmitting(false);
                setCooldownSeconds(Math.ceil(contactEnquiry.remaining() / 1000));
            }
        }
    };

    return { id, formRef, countryRef, websiteRef, countries, values, errors, status, isSubmitting, cooldownSeconds, update, onBlur, submit };
}
