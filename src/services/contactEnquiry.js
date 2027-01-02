import emailjs from "@emailjs/browser";
import { createContactPayload, validateContact } from "../validations_schemas/contact_validation_schema.js";

export const ENQUIRY_COOLDOWN_MS = 30_000;
const storageKey = "ignotec:enquiry:next-at";
const countryNames = new Intl.DisplayNames(["en"], { type: "region" });

export class EnquiryError extends Error {
    constructor(code, message) {
        super(message);
        this.name = "EnquiryError";
        this.code = code;
    }
}

export function enquiryConfig(env = {}) {
    return {
        serviceId: env.VITE_EMAILJS_SERVICE_ID?.trim(),
        templateId: env.VITE_EMAILJS_TEMPLATE_ID?.trim(),
        publicKey: env.VITE_EMAILJS_PUBLIC_KEY?.trim(),
    };
}

// One service instance protects both forms, including route changes. Storage adds
// a best-effort cooldown across tabs/reloads; it never stores enquiry contents.
export function createEnquiryService({ config, send = emailjs.send, now = Date.now, storage = () => globalThis.localStorage } = {}) {
    let inFlight = false;
    let nextAt = 0;
    const remaining = () => {
        let saved = 0;
        try { saved = Number(storage()?.getItem(storageKey)) || 0; } catch { /* Storage may be disabled. */ }
        // Ignore corrupt or implausibly distant storage timestamps.
        const current = now();
        if (saved > current + ENQUIRY_COOLDOWN_MS) saved = 0;
        return Math.max(0, Math.max(nextAt, saved) - current);
    };
    const submit = async (values, { website = "" } = {}) => {
        if (website.trim()) throw new EnquiryError("blocked", "We couldn't submit this enquiry. Please refresh the page and try again.");
        if (inFlight) throw new EnquiryError("busy", "Your enquiry is already being sent. Please wait.");
        if (remaining()) throw new EnquiryError("cooldown", "Please wait 30 seconds between enquiry attempts, then try again.");
        if (Object.keys(validateContact(values)).length) throw new EnquiryError("validation", "Please review the highlighted fields before submitting.");
        if (![config?.serviceId, config?.templateId, config?.publicKey].every((value) => typeof value === "string" && value.trim() && !value.startsWith("your_emailjs_"))) {
            throw new EnquiryError("configuration", "Online enquiries are temporarily unavailable. Please email info@ignotec.com.");
        }
        const payload = createContactPayload(values, countryNames.of(values.country));
        // Only the six existing template variables are sent to EmailJS.
        const { firstName, lastName, email, phone, country, message } = payload;
        inFlight = true;
        nextAt = now() + ENQUIRY_COOLDOWN_MS;
        try { storage()?.setItem(storageKey, String(nextAt)); } catch { /* Memory protection still applies. */ }
        try {
            const response = await send(config.serviceId, config.templateId, { firstName, lastName, email, phone, country, message }, { publicKey: config.publicKey });
            if (!Number.isInteger(response?.status) || response.status < 200 || response.status >= 300) throw new Error("Unsuccessful delivery response");
            return response;
        } catch (error) {
            if (error?.status === 429) throw new EnquiryError("rate-limit", "We're receiving several enquiries right now. Please wait a minute and try again, or email info@ignotec.com.");
            throw new EnquiryError("delivery", "We couldn't send your enquiry. Your details are still here. Please try again shortly, or email info@ignotec.com.");
        } finally {
            inFlight = false;
        }
    };
    return { submit, remaining };
}

export const contactEnquiry = createEnquiryService({ config: enquiryConfig(import.meta.env) });
