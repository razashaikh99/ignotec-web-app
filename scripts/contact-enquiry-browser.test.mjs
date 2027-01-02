// No real emails: fake configuration, mocked fetch and an independent network block.
// Run: node scripts/contact-enquiry-browser.test.mjs (Chrome must be installed).
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { build, preview } from "vite";

const pause = (ms) => new Promise((done) => setTimeout(done, ms));
const profile = await mkdtemp(join(tmpdir(), "ignotec-emailjs-test-"));
const executable = process.env.CHROME_PATH || "C:/Program Files/Google/Chrome/Application/chrome.exe";
const port = 5197;
const debugPort = 9257;
let server, browser, socket;
let sequence = 0;
const waiting = new Map();
const errors = [];
const call = (method, params = {}) => new Promise((done, fail) => {
    const id = ++sequence;
    const timer = setTimeout(() => { waiting.delete(id); fail(new Error(`CDP timed out: ${method}`)); }, 15000);
    waiting.set(id, { done, fail, timer });
    socket.send(JSON.stringify({ id, method, params }));
});
const evaluate = async (expression) => {
    const data = await call("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
    if (data.exceptionDetails) throw new Error(JSON.stringify(data.exceptionDetails));
    return data.result.value;
};
const mockScript = `
window.__emailMock={calls:[],status:200,delay:700};
// Deterministically expose the deferred Home form; form behavior is tested below.
const NativeObserver=window.IntersectionObserver;
window.IntersectionObserver=class extends NativeObserver {
  constructor(callback,options){super(callback,options);this.callback=callback;}
  observe(target){super.observe(target);if(target.querySelector('[aria-label="Loading contact form"]'))this.timer=setTimeout(()=>this.callback([{target,isIntersecting:true}],this),0);}
  disconnect(){clearTimeout(this.timer);super.disconnect();}
};
const originalFetch=window.fetch.bind(window);
window.fetch=async(input,options)=>{
  const url=typeof input==='string'?input:input.url;
  if(url.includes('api.emailjs.com')){
    window.__emailMock.calls.push(JSON.parse(options.body));
    await new Promise(done=>setTimeout(done,window.__emailMock.delay));
    return new Response(window.__emailMock.status===200?'OK':'Mock failure',{status:window.__emailMock.status});
  }
  return originalFetch(input,options);
};`;

async function open(path) {
    await call("Page.navigate", { url: `http://127.0.0.1:${port}${path}` });
    for (let count = 0; count < 300; count++) {
        await pause(100);
        const ready = await evaluate(`(()=>{const form=document.querySelector('form[aria-label$="enquiry"]');if(form){form.scrollIntoView({behavior:'instant',block:'center'});return true;}document.querySelector('[aria-label="Loading contact form"]')?.scrollIntoView({behavior:'instant',block:'center'});return false;})()`);
        if (ready) { await pause(500); return; }
        if (count % 10 === 0) await call("Input.dispatchMouseEvent", { type: "mouseWheel", x: 150, y: 450, deltaX: 0, deltaY: 100 });
    }
    throw new Error(`Enquiry form missing: ${path}; errors: ${JSON.stringify(errors)}`);
}
async function fill() {
    await evaluate(`(async()=>{
      const form=document.querySelector('form[aria-label$="enquiry"]');
      localStorage.removeItem('ignotec:enquiry:next-at');
      const values={firstName:'Test',lastName:'Person',phone:'03001234567',email:'test@example.com',message:'Mocked browser enquiry'};
      for(const[name,value]of Object.entries(values)){
        const field=form.elements.namedItem(name);
        Object.getOwnPropertyDescriptor(name==='message'?HTMLTextAreaElement.prototype:HTMLInputElement.prototype,'value').set.call(field,value);
        field.dispatchEvent(new Event('input',{bubbles:true}));
        await new Promise(done=>setTimeout(done,30));
      }
      const terms=form.elements.namedItem('termsAccepted');if(!terms.checked)terms.click();
      const country=form.querySelector('input[role=combobox]');
      country.focus();Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(country,'Pakistan');country.dispatchEvent(new Event('input',{bubbles:true}));
    })()`);
    await pause(300);
    assert.equal(await evaluate(`(()=>{const option=[...document.querySelectorAll('[role=option]')].find(el=>el.textContent==='Pakistan');option?.click();return Boolean(option);})()`), true, "Country can be selected");
    await pause(100);
}
const snapshot = () => evaluate(`(()=>{const f=document.querySelector('form[aria-label$="enquiry"]');return {calls:window.__emailMock.calls.length,params:window.__emailMock.calls[0]?.template_params,busy:f.getAttribute('aria-busy'),disabled:f.querySelector('button[type=submit]').disabled,first:f.elements.namedItem('firstName').value,email:f.elements.namedItem('email').value,phone:f.elements.namedItem('phone').value,message:f.elements.namedItem('message').value,terms:f.elements.namedItem('termsAccepted').checked,country:f.elements.namedItem('country')?.value,success:f.textContent.includes('sent successfully'),alert:f.querySelector('[role=alert]')?.textContent||'',invalid:f.querySelectorAll('[aria-invalid=true]').length};})()`);

try {
    Object.assign(process.env, { VITE_EMAILJS_SERVICE_ID: "service_mock", VITE_EMAILJS_TEMPLATE_ID: "template_mock", VITE_EMAILJS_PUBLIC_KEY: "public_mock" });
    const outDir = join(profile, "site");
    await build({ logLevel: "error", build: { outDir, emptyOutDir: true, reportCompressedSize: false } });
    server = await preview({ build: { outDir }, preview: { host: "127.0.0.1", port, strictPort: true } });
    browser = spawn(executable, ["--headless=new", "--disable-gpu", "--no-first-run", "--disable-background-networking", "--disable-renderer-backgrounding", "--disable-background-timer-throttling", "--disable-backgrounding-occluded-windows", `--remote-debugging-port=${debugPort}`, `--user-data-dir=${join(profile, "browser")}`, "about:blank"], { windowsHide: true, stdio: "ignore" });
    browser.on("error", (error) => errors.push(error.message));
    let pages;
    for (let attempt = 0; attempt < 100; attempt++) {
        try { pages = await (await fetch(`http://127.0.0.1:${debugPort}/json/list`)).json(); break; } catch { await pause(100); }
    }
    assert.ok(pages, "Chrome remote debugging is available");
    socket = new WebSocket(pages.find((page) => page.type === "page").webSocketDebuggerUrl);
    await new Promise((done, fail) => { socket.onopen = done; socket.onerror = fail; });
    socket.onmessage = ({ data }) => {
        const message = JSON.parse(data);
        const pending = waiting.get(message.id);
        if (pending) { clearTimeout(pending.timer); waiting.delete(message.id); if (message.error) pending.fail(new Error(JSON.stringify(message.error))); else pending.done(message.result); }
        if (message.method === "Runtime.exceptionThrown") errors.push(message.params.exceptionDetails.text);
    };
    await call("Page.enable"); await call("Runtime.enable"); await call("Network.enable");
    await call("Page.bringToFront");
    await call("Emulation.setFocusEmulationEnabled", { enabled: true });
    await call("Network.setBlockedURLs", { urls: ["*api.emailjs.com*"] });
    await call("Page.addScriptToEvaluateOnNewDocument", { source: mockScript });
    for (const path of ["/", "/contact"]) {
        await call("Emulation.setDeviceMetricsOverride", { width: path === "/" ? 1440 : 390, height: 900, deviceScaleFactor: 1, mobile: path !== "/" });
        await open(path);
        await evaluate(`document.querySelector('form[aria-label$="enquiry"]').requestSubmit()`); await pause(150);
        let state = await snapshot();
        assert.equal(state.calls, 0); assert.ok(state.invalid >= 4);
        await fill();
        await evaluate(`(()=>{const f=document.querySelector('form[aria-label$="enquiry"]');f.requestSubmit();f.requestSubmit();})()`);
        await pause(120); state = await snapshot();
        assert.equal(state.calls, 1); assert.equal(state.busy, "true"); assert.equal(state.disabled, true);
        await pause(1000); state = await snapshot();
        assert.equal(state.success, true); assert.equal(state.first, ""); assert.equal(state.phone, ""); assert.equal(state.email, ""); assert.equal(state.message, ""); assert.equal(state.terms, false); assert.equal(state.country, "");
        assert.deepEqual(state.params, { firstName: "Test", lastName: "Person", email: "test@example.com", phone: "+923001234567", country: "Pakistan", message: "Mocked browser enquiry" });
        assert.equal(state.disabled, true, "Cooldown disables the submit button after success");
        // Reload retains cooldown without retaining any personal field values.
        await open(path); await pause(1100);
        assert.equal((await snapshot()).disabled, true);
        // Storage is cleared only in the isolated test profile to exercise failure.
        await evaluate(`localStorage.clear()`); await open(path); await fill();
        await evaluate(`window.__emailMock.status=500;document.querySelector('form[aria-label$="enquiry"]').requestSubmit()`);
        await pause(1000); state = await snapshot();
        assert.equal(state.calls, 1); assert.match(state.alert, /couldn't send/); assert.equal(state.first, "Test"); assert.equal(state.terms, true); assert.equal(state.country, "PK");
        await evaluate(`localStorage.clear()`); await open(path); await fill();
        await evaluate(`(()=>{const f=document.querySelector('form[aria-label$="enquiry"]');f.elements.namedItem('website').value='spam.example';f.requestSubmit();})()`); await pause(150);
        state = await snapshot(); assert.equal(state.calls, 0); assert.match(state.alert, /couldn't submit/); assert.equal(state.first, "Test");
        await evaluate(`localStorage.clear()`);
        console.log(`${path}: validation, mocked success, exact payload, reset, loading, duplicates, persistent cooldown, failure preservation and honeypot passed`);
    }
    assert.deepEqual(errors, []);
    console.log("Browser checks passed. EmailJS network traffic was blocked; no actual emails were sent.");
} finally {
    if (socket?.readyState === WebSocket.OPEN) { try { await call("Browser.close"); } catch { /* Browser may close before replying. */ } socket.close(); }
    browser?.kill();
    if (server) await new Promise((done) => server.httpServer.close(done));
    // Only remove the isolated, generated profile inside the system temp folder.
    if (resolve(profile).startsWith(resolve(tmpdir()) + "/") || resolve(profile).startsWith(resolve(tmpdir()) + "\\")) {
        await rm(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }).catch(() => {});
    }
}
