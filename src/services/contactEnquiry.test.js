import { test } from "node:test";
import assert from "node:assert/strict";
import { createEnquiryService, enquiryConfig, ENQUIRY_COOLDOWN_MS } from "./contactEnquiry.js";

const values = { firstName: " Test ", lastName: " Person ", email: " test@example.com ", phone: "03001234567", country: "PK", message: " A test enquiry ", termsAccepted: true };
const config = { serviceId: "service_mock", templateId: "template_mock", publicKey: "public_mock" };
function fixture(options = {}) {
    let time = 1_000_000;
    const data = new Map();
    const calls = [];
    const send = async (...args) => { calls.push(args); return { status: 200, text: "OK" }; };
    const storage = { getItem: (key) => data.get(key), setItem: (key, value) => data.set(key, value) };
    const dependencies = { config, now: () => time, storage: () => storage, send, ...options };
    return { service: createEnquiryService(dependencies), dependencies, calls, data, advance: (ms) => { time += ms; } };
}
test("configuration uses only the three public Vite settings", () => {
    assert.deepEqual(enquiryConfig({ VITE_EMAILJS_SERVICE_ID: " service_mock ", VITE_EMAILJS_TEMPLATE_ID: "template_mock", VITE_EMAILJS_PUBLIC_KEY: "public_mock", EMAILJS_PRIVATE_KEY: "never-used" }), config);
});
test("successful mocked delivery sends exactly six normalized template parameters", async () => {
    const { service, calls } = fixture();
    assert.equal((await service.submit(values)).status, 200);
    assert.deepEqual(calls, [[config.serviceId, config.templateId, { firstName: "Test", lastName: "Person", email: "test@example.com", phone: "+923001234567", country: "Pakistan", message: "A test enquiry" }, { publicKey: "public_mock" }]]);
    assert.equal(values.firstName, " Test ");
});
test("invalid fields and rejected terms never invoke EmailJS or consume cooldown", async () => {
    const { service, calls } = fixture();
    for (const invalid of [{ ...values, firstName: "" }, { ...values, country: "" }, { ...values, phone: "123" }, { ...values, email: "bad" }, { ...values, termsAccepted: false }]) {
        await assert.rejects(service.submit(invalid), { code: "validation" });
    }
    assert.equal(calls.length, 0);
    assert.equal(service.remaining(), 0);
});
test("existing optional email and message behavior is preserved", async () => {
    const { service, calls } = fixture();
    await service.submit({ ...values, email: "", message: "" });
    assert.equal(calls[0][2].email, "");
    assert.equal(calls[0][2].message, "");
});
test("missing or placeholder configuration fails gracefully without delivery", async () => {
    for (const settings of [undefined, {}, { ...config, templateId: "" }, { ...config, publicKey: "your_emailjs_public_key" }]) {
        const { service, calls } = fixture({ config: settings });
        await assert.rejects(service.submit(values), { code: "configuration" });
        assert.equal(calls.length, 0);
        assert.equal(service.remaining(), 0);
    }
});
test("honeypot blocks submission before invoking EmailJS", async () => {
    const { service, calls } = fixture();
    await assert.rejects(service.submit(values, { website: "spam.example" }), { code: "blocked" });
    assert.equal(calls.length, 0);
});
test("concurrent submissions are blocked even after the cooldown expires", async () => {
    let resolve;
    let count = 0;
    const { service, advance } = fixture({ send: () => { count++; return new Promise((done) => { resolve = done; }); } });
    const first = service.submit(values);
    advance(ENQUIRY_COOLDOWN_MS + 1);
    await assert.rejects(service.submit(values), { code: "busy" });
    assert.equal(count, 1);
    resolve({ status: 200 });
    await first;
});
test("cooldown is shared across service instances and allows a later retry", async () => {
    const { service, dependencies, advance, calls } = fixture();
    await service.submit(values);
    const reloaded = createEnquiryService(dependencies);
    await assert.rejects(reloaded.submit(values), { code: "cooldown" });
    assert.equal(service.remaining(), ENQUIRY_COOLDOWN_MS);
    advance(ENQUIRY_COOLDOWN_MS);
    await reloaded.submit(values);
    assert.equal(calls.length, 2);
});
test("failed requests preserve input, keep cooldown and allow retry after it", async () => {
    let count = 0;
    const { service, advance } = fixture({ send: async () => { if (++count === 1) throw { status: 500, text: "Provider detail not exposed" }; return { status: 200 }; } });
    const original = { ...values };
    await assert.rejects(service.submit(values), { code: "delivery" });
    assert.deepEqual(values, original);
    await assert.rejects(service.submit(values), { code: "cooldown" });
    advance(ENQUIRY_COOLDOWN_MS);
    await service.submit(values);
    assert.equal(count, 2);
});
test("provider rate limits use a safe actionable message", async () => {
    const { service } = fixture({ send: async () => { throw { status: 429 }; } });
    await assert.rejects(service.submit(values), { code: "rate-limit" });
});
test("offline errors and malformed responses cannot be mistaken for success", async () => {
    for (const send of [async () => { throw new TypeError("Network failure"); }, async () => ({}), async () => ({ status: 400 }), async () => undefined]) {
        const { service } = fixture({ send });
        await assert.rejects(service.submit(values), { code: "delivery" });
    }
});
test("disabled or corrupt browser storage still permits safe in-memory protection", async () => {
    const { service } = fixture({ storage: () => { throw new Error("Blocked storage"); } });
    await service.submit(values);
    await assert.rejects(service.submit(values), { code: "cooldown" });
    const other = fixture();
    other.data.set("ignotec:enquiry:next-at", "NaN");
    await other.service.submit(values);
});
