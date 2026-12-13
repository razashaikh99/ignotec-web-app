import { ArrowUpRight, ChevronDown, Heart, SearchX, SlidersHorizontal, Sparkles, Sprout, Users } from "lucide-react";
import Button from "../../components/Button";
import SectionContainer from "../../components/SectionContainer";
import { careerRoles, careersContent } from "../../config/careers";
import { contactEmail } from "../../config/contact";
import CareersHero from "./components/CareersHero";
import CareerFilters from "./components/CareerFilters";
import JobCard from "./components/JobCard";
import JobDetails from "./components/JobDetails";
import useCareers from "./index.function";

const benefitIcons = { growth: Sprout, people: Users, impact: Sparkles };

export default function Careers() {
    const { filters, toggleFilter, clearFilters, hasFilters, draft, setDraft, submitSearch, resultsRef, sort, setSort, savedOnly, setSavedOnly, saved, roles, saveNotice, filterCount, toggleSaved, openRole, selectedRole, closeRole } = useCareers();
    const filterProps = { filters: filters, onToggle: toggleFilter, onClear: clearFilters, hasFilters: hasFilters };
    return <main>
        <meta name="description" content="Explore career paths across engineering, AI, design, digital marketing and IT at Ignotec. Discover our teams and introduce yourself for future opportunities." />
        <CareersHero draft={draft} setDraft={setDraft} onSearch={submitSearch} />
        <section aria-labelledby="career-roles-title" className="bg-[#f0f5f9] py-9 sm:py-11 lg:py-12">
            <SectionContainer>
                <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
                    <div><h2 ref={resultsRef} tabIndex={-1} id="career-roles-title" className="scroll-mt-6 text-2xl font-medium tracking-tight text-slate-950 outline-none sm:text-3xl">Find your place at Ignotec</h2><p className="mt-3 max-w-2xl text-xs leading-6 text-slate-500">{careersContent.notice}</p></div>
                    <div className="relative w-full shrink-0 sm:w-44"><label htmlFor="career-sort" className="sr-only">Sort roles</label><select id="career-sort" value={sort} onChange={(event) => setSort(event.target.value)} className="h-10 w-full cursor-pointer appearance-none rounded-full border border-slate-300 bg-transparent pr-10 pl-4 text-xs text-slate-700 outline-none hover:border-slate-400 focus-visible:ring-2 focus-visible:ring-purple-300"><option value="recommended">Recommended</option><option value="title">Title: A to Z</option><option value="level">Experience level</option></select><ChevronDown aria-hidden="true" className="pointer-events-none absolute top-1/2 right-4 size-3.5 -translate-y-1/2 text-slate-500" /></div>
                </div>
                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
                    <div role="group" aria-label="Role list" className="flex items-center gap-2 rounded-full bg-slate-200/60 p-1 text-xs font-medium">
                        <button type="button" aria-pressed={!savedOnly} onClick={() => setSavedOnly(false)} className={`cursor-pointer rounded-full px-4 py-2 transition-colors focus-visible:outline-2 focus-visible:outline-purple-600 ${!savedOnly ? "bg-white text-slate-950 shadow-sm" : "text-slate-500 hover:text-slate-950"}`}>All roles <span className="ml-1 text-slate-400">{careerRoles.length}</span></button>
                        <button type="button" aria-pressed={savedOnly} onClick={() => setSavedOnly(true)} className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 transition-colors focus-visible:outline-2 focus-visible:outline-purple-600 ${savedOnly ? "bg-white text-slate-950 shadow-sm" : "text-slate-500 hover:text-slate-950"}`}><Heart aria-hidden="true" className="size-3" />Saved <span className="text-slate-400">{saved.length}</span></button>
                    </div>
                    <p role="status" aria-live="polite" className="text-xs text-slate-500">{roles.length} {roles.length === 1 ? "role profile" : "role profiles"}{hasFilters || savedOnly ? " found" : " to explore"}</p>
                </div>
                {saveNotice && <p role="status" className="mt-4 rounded-xl bg-amber-50 p-3 text-xs leading-6 text-amber-900">{saveNotice}</p>}
                <div className="mt-6 lg:hidden"><details className="group rounded-2xl border border-slate-200 bg-white"><summary className="flex cursor-pointer list-none items-center justify-between px-5 py-4 text-sm font-medium text-slate-900 [&::-webkit-details-marker]:hidden"><span className="inline-flex items-center gap-2"><SlidersHorizontal aria-hidden="true" className="size-4" />Filters{filterCount > 0 && <span className="rounded-full bg-purple-100 px-2 py-0.5 text-xs text-purple-700">{filterCount}</span>}</span><ChevronDown aria-hidden="true" className="size-4 transition-transform group-open:rotate-180" /></summary><div className="border-t border-slate-100 p-5"><CareerFilters {...filterProps} /></div></details></div>
                <div className="mt-7 flex items-start gap-7 xl:gap-9">
                    <aside aria-label="Filter career roles" className="sticky top-6 hidden w-48 shrink-0 lg:block xl:w-52"><CareerFilters {...filterProps} /></aside>
                    <div className="min-w-0 flex-1">
                        {roles.length > 0 ? <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">{roles.map((role) => <JobCard key={role.id} role={role} saved={saved.includes(role.id)} onSave={toggleSaved} onView={openRole} />)}</div> : <div className="rounded-2xl border border-dashed border-slate-300 bg-white/50 px-6 py-20 text-center"><SearchX aria-hidden="true" className="mx-auto size-10 text-slate-300" /><h3 className="mt-5 text-lg font-semibold text-slate-900">{savedOnly && !saved.length ? "Your shortlist starts here." : "No matching roles just yet."}</h3><p className="mx-auto mt-3 max-w-sm text-sm leading-7 text-slate-500">{savedOnly && !saved.length ? "Tap the heart on a role to keep it in your saved list." : "Try another keyword or location, or clear the filters to explore all our teams."}</p><Button onClick={() => { clearFilters(); setSavedOnly(false); }} variant="outline" showArrow={false} className="mt-6">View all roles</Button></div>}
                        <p className="mt-6 text-center text-[11px] leading-6 text-slate-400">A place for different perspectives, shared ambition and meaningful work.</p>
                    </div>
                </div>
            </SectionContainer>
        </section>
        <section aria-labelledby="careers-culture-title" className="border-t border-slate-100 bg-white py-14 lg:py-20"><SectionContainer>
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-purple-700">More than the role</p><h2 id="careers-culture-title" className="mt-3 text-2xl font-medium tracking-tight text-slate-950 sm:text-3xl">Good work starts with good people.</h2>
            <div className="mt-9 grid gap-6 md:grid-cols-3">{careersContent.benefits.map((benefit) => { const Icon = benefitIcons[benefit.icon]; return <div key={benefit.title} className="rounded-2xl border border-slate-100 p-6"><span className="inline-flex size-10 items-center justify-center rounded-xl bg-purple-50 text-purple-600"><Icon aria-hidden="true" className="size-5" /></span><h3 className="mt-5 text-base font-semibold text-slate-950">{benefit.title}</h3><p className="mt-3 text-sm leading-7 text-slate-500">{benefit.description}</p></div>; })}</div>
        </SectionContainer></section>
        <section aria-labelledby="careers-interest-title" className="bg-[#f0f5f9] py-12 lg:py-16"><SectionContainer><div className="flex flex-col justify-between gap-7 rounded-3xl bg-[#111214] p-7 text-white sm:p-10 md:flex-row md:items-center"><div><p className="text-xs font-medium uppercase tracking-[0.14em] text-sky-300">Keep the conversation going</p><h2 id="careers-interest-title" className="mt-3 text-2xl font-medium tracking-tight sm:text-3xl">Have a different strength?</h2><p className="mt-4 max-w-xl text-sm leading-7 text-white/60">Tell us what you love building and share your portfolio or CV. We'd love to understand where your skills could fit.</p></div><Button href={`mailto:${contactEmail}?subject=${encodeURIComponent("Career interest at Ignotec")}`} variant="light" icon={ArrowUpRight} className="shrink-0 self-start md:self-center">Introduce yourself</Button></div></SectionContainer></section>
        <JobDetails role={selectedRole} saved={selectedRole ? saved.includes(selectedRole.id) : false} onSave={toggleSaved} onClose={closeRole} />
    </main>;
}
