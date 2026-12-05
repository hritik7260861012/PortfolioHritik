"use client";

import {
  SiApachemaven,
  SiMysql,
  SiPostgresql,
  SiReact,
  SiSpringboot,
} from "react-icons/si";
import { FaJava } from "react-icons/fa6";
import { Braces, GitBranch, Terminal } from "lucide-react";

const codeLines = [
  { indent: 0, content: <><span className="text-amber-300">@RestController</span></> },
  { indent: 0, content: <><span className="text-amber-300">@RequestMapping</span><span className="text-slate-400">(</span><span className="text-emerald-300">&quot;/api/profile&quot;</span><span className="text-slate-400">)</span></> },
  { indent: 0, content: <><span className="text-violet-300">public class</span> <span className="text-cyan-300">PortfolioController</span> <span className="text-slate-400">{"{"}</span></> },
  { indent: 0, content: <span className="text-slate-600"> </span> },
  { indent: 1, content: <><span className="text-amber-300">@GetMapping</span></> },
  { indent: 1, content: <><span className="text-violet-300">public</span> <span className="text-cyan-300">ResponseEntity</span><span className="text-slate-400">&lt;</span><span className="text-cyan-300">Developer</span><span className="text-slate-400">&gt;</span> <span className="text-sky-300">getProfile</span><span className="text-slate-400">() {"{"}</span></> },
  { indent: 2, content: <><span className="text-violet-300">return</span> <span className="text-cyan-300">ResponseEntity</span><span className="text-slate-400">.</span><span className="text-sky-300">ok</span><span className="text-slate-400">(</span></> },
  { indent: 3, content: <><span className="text-cyan-300">Developer</span><span className="text-slate-400">.</span><span className="text-sky-300">builder</span><span className="text-slate-400">()</span></> },
  { indent: 4, content: <><span className="text-slate-400">.</span><span className="text-sky-300">name</span><span className="text-slate-400">(</span><span className="text-emerald-300">&quot;Hritik Singh&quot;</span><span className="text-slate-400">)</span></> },
  { indent: 4, content: <><span className="text-slate-400">.</span><span className="text-sky-300">role</span><span className="text-slate-400">(</span><span className="text-emerald-300">&quot;Full Stack Developer&quot;</span><span className="text-slate-400">)</span></> },
  { indent: 4, content: <><span className="text-slate-400">.</span><span className="text-sky-300">stack</span><span className="text-slate-400">(</span><span className="text-cyan-300">List</span><span className="text-slate-400">.</span><span className="text-sky-300">of</span><span className="text-slate-400">(</span><span className="text-emerald-300">&quot;Java&quot;</span><span className="text-slate-400">, </span><span className="text-emerald-300">&quot;Spring Boot&quot;</span><span className="text-slate-400">, </span><span className="text-emerald-300">&quot;React&quot;</span><span className="text-slate-400">))</span></> },
  { indent: 4, content: <><span className="text-slate-400">.</span><span className="text-sky-300">status</span><span className="text-slate-400">(</span><span className="text-cyan-300">Status</span><span className="text-slate-400">.</span><span className="text-amber-300">OPEN_TO_WORK</span><span className="text-slate-400">)</span></> },
  { indent: 4, content: <><span className="text-slate-400">.</span><span className="text-sky-300">build</span><span className="text-slate-400">()</span></> },
  { indent: 2, content: <><span className="text-slate-400">);</span></> },
  { indent: 1, content: <><span className="text-slate-400">{"}"}</span></> },
  { indent: 0, content: <><span className="text-slate-400">{"}"}</span></> },
  { indent: 0, content: <span className="text-slate-500">{"// shipping something new"}</span> },
];

const floatingChips = [
  { label: "Java", icon: FaJava, className: "right-[-1.25rem] top-[14%]", delay: "0s" },
  {
    label: "Spring Boot",
    icon: SiSpringboot,
    className: "left-[-1.5rem] top-[38%]",
    delay: "1.2s",
  },
  {
    label: "React",
    icon: SiReact,
    className: "right-[-1.5rem] bottom-[18%]",
    delay: "0.6s",
  },
  {
    label: "PostgreSQL",
    icon: SiPostgresql,
    className: "left-[4%] bottom-[-1rem]",
    delay: "1.8s",
  },
];

export function HeroCodeWindow({
  terminalText,
  statusText,
}: {
  terminalText: string;
  statusText: string;
}) {
  return (
    <div className="relative mx-auto w-full max-w-[34rem]">
      <div
        aria-hidden="true"
        className="absolute -inset-8 rounded-[2.5rem] bg-[radial-gradient(circle_at_30%_20%,var(--glow-primary),transparent_55%),radial-gradient(circle_at_75%_85%,var(--glow-accent),transparent_55%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 translate-x-4 translate-y-4 rounded-2xl border border-border/70 bg-card/40"
      />

      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#080a10] shadow-[0_30px_100px_-30px_rgba(0,0,0,0.85)] ring-1 ring-white/[0.04]">
        <div className="flex items-center justify-between gap-3 border-b border-white/[0.07] bg-white/[0.02] px-4 py-2.5">
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="size-2.5 rounded-full bg-[#ff5f57]/90" />
              <span className="size-2.5 rounded-full bg-[#febc2e]/90" />
              <span className="size-2.5 rounded-full bg-[#28c840]/90" />
            </div>
            <span className="truncate rounded-md bg-white/[0.05] px-2 py-1 font-mono text-[10px] text-slate-300">
              PortfolioController.java
            </span>
          </div>
          <span className="shrink-0 rounded-full border border-violet-400/20 bg-violet-400/10 px-2 py-0.5 font-mono text-[9px] font-medium text-violet-200">
            Java 21
          </span>
        </div>

        <div className="relative overflow-x-auto px-3 py-4 sm:px-4" dir="ltr">
          <pre className="min-w-fit font-mono text-[10px] leading-[1.9] sm:text-[11.5px]">
            <code>
              {codeLines.map((line, index) => (
                <div key={index} className="flex">
                  <span
                    aria-hidden="true"
                    className="mr-3 inline-block w-4 shrink-0 select-none text-right text-[9px] text-slate-700 sm:mr-4 sm:text-[10px]"
                  >
                    {index + 1}
                  </span>
                  <span style={{ paddingLeft: `${line.indent * 0.9}rem` }}>
                    {line.content}
                  </span>
                </div>
              ))}
            </code>
          </pre>
          <span
            aria-hidden="true"
            className="ml-[2.1rem] mt-0.5 inline-block h-3.5 w-1.5 animate-blink bg-cyan-300/80 sm:ml-[2.4rem]"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.07] bg-white/[0.02] px-4 py-2.5">
          <div className="flex items-center gap-2 text-[10px] text-slate-400">
            <Terminal className="size-3 text-emerald-400" aria-hidden="true" />
            <span className="text-emerald-400">●</span>
            <span className="truncate">{terminalText}</span>
          </div>
          <div className="flex items-center gap-3 text-[9px] text-slate-500">
            <span className="inline-flex items-center gap-1">
              <GitBranch className="size-2.5" aria-hidden="true" /> main
            </span>
            <span>UTF-8</span>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute -right-2 -top-2 flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-[#07100c]/90 px-2.5 py-1.5 text-[10px] font-medium text-emerald-300 shadow-lg backdrop-blur sm:-right-5 sm:-top-4">
        <span className="relative flex size-1.5">
          <span className="absolute inline-flex size-full animate-pulse-soft rounded-full bg-emerald-400" />
          <span className="relative inline-flex size-1.5 rounded-full bg-emerald-400" />
        </span>
        {statusText}
      </div>

      <div className="hidden sm:block" aria-hidden="true">
        {floatingChips.map(({ label, icon: Icon, className, delay }) => (
          <div
            key={label}
            className={`absolute ${className} animate-float`}
            style={{ animationDelay: delay }}
          >
            <div className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#0c0e15]/85 px-2.5 py-1.5 text-[10px] font-medium text-slate-200 shadow-[0_12px_35px_-15px_rgba(0,0,0,0.9)] backdrop-blur">
              <Icon className="size-3.5 text-violet-300" />
              {label}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-center gap-2 text-[10px] text-muted-foreground sm:hidden">
        <Braces className="size-3" aria-hidden="true" />
        <span className="flex items-center gap-2">
          <FaJava className="size-3 text-orange-400" />
          <SiSpringboot className="size-3 text-green-500" />
          <SiReact className="size-3 text-cyan-400" />
          <SiMysql className="size-3 text-sky-500" />
          <SiApachemaven className="size-3 text-red-400" />
        </span>
      </div>
    </div>
  );
}
