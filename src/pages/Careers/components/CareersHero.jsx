import { MapPin, Search, Sparkle, ArrowUpRight } from "lucide-react";
import { careersContent } from "../../../config/careers";
import Button from "../../../components/Button";
import InputField from "../../../components/InputField";
import SectionContainer from "../../../components/SectionContainer";

export default function CareersHero({ draft, setDraft, onSearch }) {
    return <section className="relative isolate overflow-hidden bg-[#111214] pt-32 pb-10 text-white md:pt-40 md:pb-12">
        <div aria-hidden="true" className="pointer-events-none absolute -top-50 right-0 -z-10 size-140 rounded-full bg-purple-600/10 blur-3xl" />
        <SectionContainer className="relative">
            <div className="relative mb-9 lg:mb-11">
                <p className="text-xs font-semibold tracking-[0.18em] text-sky-300">{careersContent.eyebrow}</p>
                <div className="mt-4 flex max-w-3xl items-center gap-5"><h1 className="text-3xl leading-tight font-medium tracking-tight sm:text-4xl lg:text-5xl">{careersContent.title}</h1><Sparkle aria-hidden="true" className="hidden size-11 shrink-0 text-white sm:block" fill="currentColor" strokeWidth={0.5} /></div>
                <p className="mt-5 max-w-xl text-sm leading-7 text-white/60 sm:text-base">{careersContent.description}</p>
                <div aria-hidden="true" className="pointer-events-none absolute -top-9 right-5 hidden size-56 lg:block xl:right-14 xl:size-60">
                    <div className="absolute inset-0 rotate-12 bg-sky-400/80" style={{ clipPath: "polygon(50% 0%,61% 14%,78% 6%,81% 25%,100% 28%,91% 46%,100% 64%,81% 70%,80% 90%,60% 88%,50% 100%,39% 88%,20% 94%,18% 75%,0% 70%,9% 52%,0% 34%,19% 28%,21% 9%,39% 14%)" }} />
                    <img src={careersContent.image} alt="" width="240" height="240" decoding="async" className="relative size-full object-cover grayscale" style={{ clipPath: "polygon(50% 0%,61% 14%,78% 6%,81% 25%,100% 28%,91% 46%,100% 64%,81% 70%,80% 90%,60% 88%,50% 100%,39% 88%,20% 94%,18% 75%,0% 70%,9% 52%,0% 34%,19% 28%,21% 9%,39% 14%)" }} />
                    <span className="absolute right-0 bottom-3 flex size-12 items-center justify-center rounded-full bg-white text-slate-950"><ArrowUpRight className="size-6" /></span>
                </div>
            </div>
            <form role="search" aria-label="Search career roles" onSubmit={onSearch} className="relative flex flex-col gap-2 rounded-3xl bg-white p-2.5 text-slate-900 shadow-xl shadow-black/10 md:flex-row md:items-center md:rounded-full">
                <div className="relative min-w-0 flex-1">
                    <Search aria-hidden="true" className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-slate-400 md:left-5" strokeWidth={1.6} />
                    <label htmlFor="careers-query" className="sr-only">Job title or keyword</label>
                    <InputField id="careers-query" type="search" maxLength={150} value={draft.query} onChange={(event) => setDraft((previous) => ({ ...previous, query: event.target.value }))} placeholder="Job title or keyword" className="h-12 w-full rounded-full bg-transparent pr-4 pl-12 text-sm outline-none placeholder:text-slate-400 focus:ring-2 focus:ring-purple-300 md:h-14 md:pl-14" />
                </div>
                <div className="hidden h-8 border-l border-slate-200 md:block" aria-hidden="true" />
                <div className="relative min-w-0 flex-1">
                    <MapPin aria-hidden="true" className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-slate-400 md:left-5" strokeWidth={1.6} />
                    <label htmlFor="careers-location" className="sr-only">Country, city or remote</label>
                    <InputField id="careers-location" maxLength={100} value={draft.location} onChange={(event) => setDraft((previous) => ({ ...previous, location: event.target.value }))} placeholder="Country, city or remote" className="h-12 w-full rounded-full bg-transparent pr-4 pl-12 text-sm outline-none placeholder:text-slate-400 focus:ring-2 focus:ring-purple-300 md:h-14 md:pl-14" />
                </div>
                <Button type="submit" variant="footer" showArrow={false} className="border-transparent bg-sky-500 hover:bg-sky-600 focus-visible:outline-sky-500 md:min-w-32">Search</Button>
            </form>
        </SectionContainer>
    </section>;
}
