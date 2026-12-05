import type { ReactNode } from "react";
import {
  ArrowUpRight,
  BarChart3,
  Bookmark,
  Check,
  FileText,
  Filter,
  GraduationCap,
  MapPin,
  Search,
  Sparkles,
  Star,
  Upload,
} from "lucide-react";
import { cn } from "@/lib/utils";

function BrowserFrame({
  url,
  children,
  accent,
}: {
  url: string;
  children: ReactNode;
  accent: string;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-white/[0.09] bg-[#080a10] shadow-[0_24px_70px_-30px_rgba(0,0,0,0.95)] ring-1 ring-white/[0.03] transition-transform duration-500 group-hover:-translate-y-1">
      <div className="flex items-center gap-2 border-b border-white/[0.07] bg-white/[0.02] px-3 py-2">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="size-2 rounded-full bg-[#ff5f57]/80" />
          <span className="size-2 rounded-full bg-[#febc2e]/80" />
          <span className="size-2 rounded-full bg-[#28c840]/80" />
        </div>
        <div className="mx-auto flex w-[58%] items-center justify-center gap-1 rounded-md border border-white/[0.06] bg-white/[0.04] px-2 py-[3px]">
          <span className="size-1 rounded-full" style={{ backgroundColor: accent }} />
          <span className="truncate font-mono text-[7px] text-slate-400">{url}</span>
        </div>
        <div className="w-4" />
      </div>
      <div className="relative aspect-[16/11] overflow-hidden p-2.5 sm:p-3">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 size-40 rounded-full blur-3xl"
          style={{ backgroundColor: accent, opacity: 0.12 }}
        />
        {children}
      </div>
    </div>
  );
}

function CollegeCard({
  name,
  location,
  rating,
  rank,
  tint,
  compact = false,
}: {
  name: string;
  location: string;
  rating: string;
  rank: string;
  tint: string;
  compact?: boolean;
}) {
  return (
    <div className="rounded-md border border-white/[0.07] bg-white/[0.035] p-1.5">
      <div className="flex items-start gap-1.5">
        <span
          className="flex size-6 shrink-0 items-center justify-center rounded"
          style={{ backgroundColor: `${tint}22`, color: tint }}
        >
          <GraduationCap className="size-3" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-1">
            <p className="truncate text-[7.5px] font-semibold text-slate-100">{name}</p>
            <span className="shrink-0 rounded-sm bg-violet-500/15 px-1 py-[1px] text-[5.5px] font-medium text-violet-300">
              {rank}
            </span>
          </div>
          <p className="mt-0.5 flex items-center gap-0.5 truncate text-[5.5px] text-slate-500">
            <MapPin className="size-1.5" /> {location}
          </p>
          <div className="mt-1 flex items-center gap-2 text-[5.5px] text-slate-400">
            <span className="flex items-center gap-0.5 text-amber-300">
              <Star className="size-1.5 fill-amber-300" /> {rating}
            </span>
            <span>₹1.2L / yr</span>
            {!compact ? <span className="text-emerald-400">Placements 92%</span> : null}
          </div>
        </div>
      </div>
    </div>
  );
}

function CollegeFinderPreview() {
  return (
    <BrowserFrame url="college-ten-rosy.vercel.app" accent="#8B5CF6">
      <div className="flex h-full gap-2">
        <aside className="hidden w-9 shrink-0 flex-col items-center gap-2 rounded-md border border-white/[0.06] bg-white/[0.02] py-2 sm:flex">
          <span className="flex size-5 items-center justify-center rounded bg-gradient-to-br from-violet-500 to-cyan-400 font-mono text-[7px] font-bold text-white">
            C
          </span>
          <span className="mt-1 flex size-5 items-center justify-center rounded bg-violet-500/15 text-violet-300">
            <Search className="size-2.5" />
          </span>
          <span className="flex size-5 items-center justify-center rounded text-slate-500">
            <BarChart3 className="size-2.5" />
          </span>
          <span className="flex size-5 items-center justify-center rounded text-slate-500">
            <Bookmark className="size-2.5" />
          </span>
          <div className="mt-auto size-5 rounded-full bg-gradient-to-br from-cyan-400/70 to-violet-500/70" />
        </aside>

        <div className="flex min-w-0 flex-1 flex-col gap-1.5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-[8px] font-semibold tracking-tight text-white">
                Find your college
              </p>
              <p className="mt-0.5 text-[5.5px] text-slate-500">
                45+ engineering colleges across India
              </p>
            </div>
            <span className="flex items-center gap-1 rounded border border-white/[0.08] bg-white/[0.03] px-1.5 py-[3px] text-[5.5px] text-slate-300">
              <Filter className="size-1.5" /> Filters
            </span>
          </div>

          <div className="flex items-center gap-1.5 rounded-md border border-white/[0.08] bg-white/[0.035] px-2 py-1">
            <Search className="size-2 text-slate-500" />
            <span className="text-[6px] text-slate-500">
              Search colleges, cities, courses…
            </span>
            <span className="ml-auto rounded bg-violet-500 px-1.5 py-[2px] text-[5.5px] font-medium text-white">
              Search
            </span>
          </div>

          <div className="grid min-h-0 flex-1 grid-cols-[1.35fr_1fr] gap-1.5">
            <div className="flex min-h-0 flex-col gap-1.5">
              <CollegeCard
                name="IIT Bombay"
                location="Mumbai, Maharashtra"
                rating="4.8"
                rank="#1"
                tint="#8B5CF6"
              />
              <CollegeCard
                name="BITS Pilani"
                location="Pilani, Rajasthan"
                rating="4.6"
                rank="#4"
                tint="#22D3EE"
                compact
              />
              <CollegeCard
                name="NIT Trichy"
                location="Tiruchirappalli, TN"
                rating="4.5"
                rank="#7"
                tint="#34D399"
                compact
              />
            </div>

            <div className="flex min-h-0 flex-col rounded-md border border-white/[0.07] bg-white/[0.025] p-1.5">
              <div className="flex items-center justify-between">
                <p className="text-[6px] font-semibold text-slate-200">Compare</p>
                <span className="rounded-full bg-cyan-400/10 px-1 py-[1px] text-[5px] text-cyan-300">
                  2 / 3
                </span>
              </div>
              <div className="mt-1.5 space-y-1">
                {["IIT Bombay", "BITS Pilani", ""].map((slot, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-1 rounded border border-dashed border-white/[0.09] px-1 py-[3px]"
                  >
                    <span className="flex size-3 items-center justify-center rounded-sm bg-violet-500/15 text-[5px] font-semibold text-violet-300">
                      {index + 1}
                    </span>
                    <span className={cn("truncate text-[5.5px]", slot ? "text-slate-300" : "text-slate-600")}>
                      {slot || "Add college"}
                    </span>
                    {slot ? <Check className="ml-auto size-1.5 text-emerald-400" /> : null}
                  </div>
                ))}
              </div>

              <div className="mt-auto pt-1.5">
                <div className="space-y-1">
                  {[
                    { label: "Fees", a: 72, b: 58 },
                    { label: "Placement", a: 92, b: 84 },
                    { label: "Rating", a: 96, b: 91 },
                  ].map((row) => (
                    <div key={row.label}>
                      <p className="text-[4.5px] text-slate-500">{row.label}</p>
                      <div className="mt-0.5 flex gap-0.5">
                        <div className="h-[2px] flex-1 overflow-hidden rounded-full bg-white/5">
                          <div
                            className="h-full rounded-full bg-violet-500"
                            style={{ width: `${row.a}%` }}
                          />
                        </div>
                        <div className="h-[2px] flex-1 overflow-hidden rounded-full bg-white/5">
                          <div
                            className="h-full rounded-full bg-cyan-400"
                            style={{ width: `${row.b}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-1.5 flex items-center justify-center gap-1 rounded bg-gradient-to-r from-violet-500 to-cyan-500 py-[3px] text-[5.5px] font-medium text-white">
                  Compare colleges <ArrowUpRight className="size-1.5" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </BrowserFrame>
  );
}

function AtsPreview() {
  return (
    <BrowserFrame url="resume-ats-checker-tw5s.vercel.app" accent="#22D3EE">
      <div className="flex h-full flex-col gap-1.5">
        <div className="flex items-center justify-between gap-2 border-b border-white/[0.06] pb-1.5">
          <div className="flex items-center gap-1.5">
            <span className="flex size-5 items-center justify-center rounded bg-gradient-to-br from-cyan-400 to-emerald-400 text-[7px] font-bold text-[#04161b]">
              A
            </span>
            <div>
              <p className="text-[7.5px] font-semibold text-white">ATS Resume Checker</p>
              <p className="text-[5px] text-slate-500">Resume analysis platform</p>
            </div>
          </div>
          <span className="flex items-center gap-1 rounded border border-emerald-400/20 bg-emerald-400/10 px-1.5 py-[2px] text-[5px] text-emerald-300">
            <span className="size-1 rounded-full bg-emerald-400" /> Analysis ready
          </span>
        </div>

        <div className="grid min-h-0 flex-1 grid-cols-[1.15fr_1fr] gap-1.5">
          <div className="flex min-h-0 flex-col gap-1.5">
            <div className="flex flex-1 flex-col items-center justify-center rounded-md border border-dashed border-cyan-400/25 bg-cyan-400/[0.035] p-2 text-center">
              <span className="flex size-7 items-center justify-center rounded-full bg-cyan-400/10 text-cyan-300">
                <Upload className="size-3" />
              </span>
              <p className="mt-1 text-[6px] font-medium text-slate-200">
                Drop your resume here
              </p>
              <p className="text-[5px] text-slate-500">PDF or DOCX · up to 5 MB</p>
              <span className="mt-1.5 rounded bg-cyan-400 px-2 py-[2px] text-[5px] font-semibold text-[#04161b]">
                Choose file
              </span>
            </div>
            <div className="flex items-center gap-1.5 rounded-md border border-white/[0.07] bg-white/[0.03] p-1.5">
              <span className="flex size-5 items-center justify-center rounded bg-rose-500/15 text-rose-300">
                <FileText className="size-2.5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[5.5px] font-medium text-slate-200">
                  hritik-singh-resume.pdf
                </p>
                <div className="mt-0.5 h-[2px] overflow-hidden rounded-full bg-white/5">
                  <div className="h-full w-full rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400" />
                </div>
              </div>
              <span className="rounded bg-emerald-400/10 px-1 py-[1px] text-[4.5px] text-emerald-300">
                100%
              </span>
            </div>
            <div className="grid grid-cols-2 gap-1">
              {[
                { label: "Matched", value: "18", tone: "text-emerald-300" },
                { label: "Missing", value: "06", tone: "text-rose-300" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded border border-white/[0.07] bg-white/[0.025] px-1.5 py-1"
                >
                  <p className="text-[4.5px] text-slate-500">{item.label}</p>
                  <p className={cn("text-[9px] font-semibold", item.tone)}>{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex min-h-0 flex-col gap-1.5 rounded-md border border-white/[0.07] bg-white/[0.025] p-2">
            <div className="flex items-center justify-between">
              <p className="text-[6px] font-semibold text-slate-200">ATS Score</p>
              <Sparkles className="size-2 text-cyan-300" />
            </div>
            <div className="relative mx-auto my-0.5 size-[64px]">
              <svg viewBox="0 0 64 64" className="size-full -rotate-90">
                <circle cx="32" cy="32" r="27" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="5" />
                <circle
                  cx="32"
                  cy="32"
                  r="27"
                  fill="none"
                  stroke="url(#atsGradient)"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeDasharray="169.6"
                  strokeDashoffset="30.5"
                />
                <defs>
                  <linearGradient id="atsGradient" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#22D3EE" />
                    <stop offset="100%" stopColor="#34D399" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-[15px] font-semibold leading-none text-white">82</span>
                <span className="mt-0.5 text-[4.5px] text-slate-500">out of 100</span>
              </div>
            </div>
            <p className="text-center text-[5.5px] font-medium text-emerald-300">
              Strong match
            </p>

            <div className="mt-1 space-y-1">
              <p className="text-[5px] font-medium text-slate-400">Matched keywords</p>
              <div className="flex flex-wrap gap-0.5">
                {["Java", "Spring Boot", "REST API", "React", "SQL"].map((keyword) => (
                  <span
                    key={keyword}
                    className="rounded-sm bg-emerald-400/10 px-1 py-[1px] text-[4.5px] text-emerald-300"
                  >
                    {keyword}
                  </span>
                ))}
              </div>
              <p className="pt-0.5 text-[5px] font-medium text-slate-400">Missing keywords</p>
              <div className="flex flex-wrap gap-0.5">
                {["Docker", "AWS", "CI/CD"].map((keyword) => (
                  <span
                    key={keyword}
                    className="rounded-sm bg-rose-400/10 px-1 py-[1px] text-[4.5px] text-rose-300"
                  >
                    {keyword}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </BrowserFrame>
  );
}

export function ProjectPreview({ id }: { id: "collegefinder" | "ats" }) {
  return id === "collegefinder" ? <CollegeFinderPreview /> : <AtsPreview />;
}
