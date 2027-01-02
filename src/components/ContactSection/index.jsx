import ErrorText from "../ErrorText";
import Text from "../Text";
import InputField from "../InputField";
import { Link } from "react-router-dom";
import CountryField from "./components/CountryField";
import Button from "../Button";
import useContactSection from "./index.function";

const ContactSection = ({ page = false }) => {
    const { id, formRef, countryRef, websiteRef, countries, values, errors, status, isSubmitting, cooldownSeconds, update, onBlur, submit } =
        useContactSection();
    const errorText = (name) => (
        <ErrorText id={`${id}-${name}-error`} className="mt-2 text-xs leading-5 text-red-600">
            {errors[name]}
        </ErrorText>
    );
    const inputClasses = (name) =>
        `w-full rounded-full border bg-white px-5 py-3.5 text-sm text-slate-900 outline-none transition-shadow placeholder:text-slate-400 focus:ring-4 ${errors[name] ? "border-red-500 focus:ring-red-100" : "border-slate-300 focus:border-purple-500 focus:ring-purple-100"}`;
    const input = (name, label, placeholder, type, required, autoComplete) => (
        <InputField
            id={`${id}-` + name}
            name={name}
            label={label}
            type={type}
            value={values[name]}
            autoComplete={autoComplete}
            required={required}
            placeholder={placeholder}
            error={errors[name]}
            onChange={(event) => update(name, event.target.value)}
            onBlur={() => onBlur(name)}
            className={inputClasses(name)}
        />
    );

    return (
        <section
            className={`relative isolate overflow-hidden py-16 lg:py-24 ${page ? "bg-contact-background" : "bg-black"}`}
        >
            {!page && (
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_right_bottom,#c111a9_0%,#521b55_25%,transparent_65%)]"
                />
            )}
            <div className="mx-auto grid max-w-360 items-center gap-12 px-6 lg:grid-cols-2 lg:gap-24 lg:px-14">
                {page ? (
                    <div className="max-w-110">
                        <Text as="h2" className="text-2xl leading-snug font-normal text-black sm:text-[28px]">
                            Continue Your Journey{" "}
                            <strong className="font-bold">
                                To Explore, Learn, And Succeed With Ignotec!
                            </strong>
                        </Text>
                    </div>
                ) : (
                    <Text
                        as="h2"
                        className="max-w-140 text-3xl leading-tight font-normal tracking-tight text-white sm:text-4xl"
                    >
                        Let's{" "}
                        <span className="bg-linear-to-r from-purple-400 to-fuchsia-400 bg-clip-text text-transparent">
                            build what's
                        </span>
                        <br /> next, together.
                    </Text>
                )}
                <form
                    ref={formRef}
                    onSubmit={submit}
                    aria-label={page ? "Contact Us enquiry" : "Homepage enquiry"}
                    aria-busy={isSubmitting}
                    noValidate
                    className={`w-full rounded-3xl bg-white p-6 sm:p-9 ${page ? "border border-purple-100 shadow-xl shadow-purple-950/5" : "shadow-2xl"}`}
                >
                    {page && (
                        <div className="mb-7">
                            <Text as="h2" className="text-xl font-medium text-slate-950">
                                Tell us about your project
                            </Text>
                            <Text className="mt-2 text-sm text-slate-500">
                                Fields marked <span className="text-red-500">*</span> are required.
                            </Text>
                        </div>
                    )}
                    <div className="absolute -left-2500 top-0 size-px overflow-hidden" aria-hidden="true" inert>
                        <label htmlFor={`${id}-website`}>Leave this field empty</label>
                        <input ref={websiteRef} id={`${id}-website`} name="website" type="text" autoComplete="off" tabIndex={-1} />
                    </div>
                    <fieldset disabled={isSubmitting} className="min-w-0 space-y-5 border-0 p-0">
                        <div className="grid gap-4 sm:grid-cols-2">
                            {input("firstName", "First name", "First name", "text", true, "given-name")}
                            {input("lastName", "Last name", "Last name", "text", true, "family-name")}
                        </div>
                        {input("phone", "Contact number", "Phone number", "tel", true, "tel")}
                        <CountryField
                            id={`${id}-country`}
                            inputRef={countryRef}
                            countries={countries}
                            value={values.country}
                            error={errors.country}
                            onChange={(value) => update("country", value)}
                            onBlur={() => onBlur("country")}
                            disabled={isSubmitting}
                        />
                        {input("email", "Email", "you@company.com", "email", false, "email")}
                        <div>
                            <label
                                htmlFor={`${id}-message`}
                                className="mb-2 block text-sm font-medium text-slate-900"
                            >
                                How may we provide our assistance and support to you?
                            </label>
                            <InputField
                                as="textarea"
                                id={`${id}-message`}
                                name="message"
                                rows={4}
                                value={values.message}
                                placeholder="Tell us a little about your project..."
                                onChange={(event) => update("message", event.target.value)}
                                onBlur={() => onBlur("message")}
                                aria-invalid={Boolean(errors.message)}
                                aria-describedby={errors.message ? `${id}-message-error` : undefined}
                                className={`${inputClasses("message")} rounded-3xl! resize-y`}
                            />
                            {errorText("message")}
                        </div>
                        <div>
                            <label className="flex items-center gap-3 text-sm text-slate-700">
                                <InputField
                                    name="termsAccepted"
                                    type="checkbox"
                                    required
                                    checked={values.termsAccepted}
                                    onChange={(event) => update("termsAccepted", event.target.checked)}
                                    aria-invalid={Boolean(errors.termsAccepted)}
                                    aria-describedby={
                                        errors.termsAccepted ? `${id}-termsAccepted-error` : undefined
                                    }
                                    className="size-5 accent-purple-600"
                                />
                                <span>{'I agree to the '}<Link
                                    to="/terms"
                                    className="text-purple-700 underline underline-offset-2"
                                >Terms &amp; Conditions</Link></span>
                            </label>
                            {errorText("termsAccepted")}
                        </div>
                        <Text className="text-xs leading-5 text-slate-500">
                            {"By submitting this form, you agree to our "}
                            <Link to="/privacy-policy" className="text-purple-700 underline">Privacy Policy</Link>
                            {" and allow us to contact you about your enquiry."}
                        </Text>
                        {errors.submit && <div role="alert">{errorText("submit")}</div>}
                        {status && (
                            <Text role="status" className="rounded-xl bg-green-50 p-3 text-sm text-green-700">
                                {status}
                            </Text>
                        )}
                        {cooldownSeconds > 0 && !isSubmitting && <Text role="status" className="text-xs text-slate-500">You can send another enquiry in {cooldownSeconds} seconds.</Text>}
                        <Button type="submit" variant="outline" showArrow={false} disabled={isSubmitting || cooldownSeconds > 0} className="shadow-sm">
                            {isSubmitting ? "Sending Enquiry…" : "Submit Enquiry"}
                        </Button>
                    </fieldset>
                </form>
            </div>
        </section>
    );
};

export default ContactSection;
