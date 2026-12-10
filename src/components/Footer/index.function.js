import { useId, useState } from "react";
import { isValidEmail } from "../../validations_schemas/common_validation_rules";

export default function useFooter() {
    const id = useId();
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");
    const [status, setStatus] = useState("");
    const subscribe = (event) => {
        event.preventDefault();
        const value = email.trim();
        if (!isValidEmail(value)) {
            setError("Please enter a valid email address.");
            setStatus("");
            event.currentTarget.elements.namedItem("email").focus();
            return;
        }
        console.log("Newsletter subscription payload:", { email: value });
        setError("");
        setStatus("Email validated and logged for preview.");
    };

    const updateEmail = (event) => {
        setEmail(event.target.value);
        setError("");
        setStatus("");
    };

    return { id, email, error, status, subscribe, updateEmail };
}
