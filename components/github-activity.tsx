"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  Flame,
  FolderGit2,
  Info,
  RefreshCw,
  Star,
  Users,
  GitFork,
  UserPlus,
} from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { siteConfig, externalLinkProps } from "@/data/site";
import { useLanguage } from "@/lib/i18n/language-provider";
import {
  fetchGitHubData,
  getLanguageBreakdown,
  type ContributionDay,
  type GitHubData,
} from "@/lib/github";
import { cn } from "@/lib/utils";
import { buttonStyles } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

type Status = "idle" | "loading" | "success" | "error";

const contributionLevels = [
  "bg-foreground/[0.055]",
  "bg-primary/20",
  "bg-primary/40",
  "bg-primary/65",
  "bg-primary",
];

function StatTile({
  icon: Icon,
  value,
  label,
  loading,
}: {
  icon: typeof Users;
  value: number;
  label: string;
  loading: boolean;
}) {
  const { number } = useLanguage();
  return (
    <div className="card-surface relative overflow-hidden rounded-xl p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="flex size-8 items-center justify-center rounded-lg border border-border bg-muted/50 text-primary">
          <Icon className="size-3.5" aria-hidden="true" />
        </span>
      </div>
      {loading ? (
        <div className="mt-3 h-7 w-14 animate-shimmer rounded bg-muted" />
      ) : (
        <p className="mt-2.5 text-2xl font-semibold tabular-nums tracking-[-0.04em] text-foreground">
          {number(value)}
        </p>
      )}
      <p className="mt-0.5 text-[10.5px] font-medium text-muted-foreground">{label}</p>
    </div>
  );
}

function buildWeeks(days: ContributionDay[]): Array<Array<ContributionDay | null>> {
  if (days.length === 0) return [];
  const weeks: Array<Array<ContributionDay | null>> = [];
  let current: Array<ContributionDay | null> = [];

  const firstDate = new Date(`${days[0].date}T00:00:00Z`);
  const firstDay = firstDate.getUTCDay();
  for (let index = 0; index < firstDay; index += 1) current.push(null);

  for (const day of days) {
    const date = new Date(`${day.date}T00:00:00Z`);
    if (date.getUTCDay() === 0 && current.length > 0) {
      weeks.push(current);
      current = [];
    }
    current.push(day);
  }
  if (current.length > 0) {
    while (current.length < 7) current.push(null);
    weeks.push(current);
  }
  return weeks;
}

export function GitHubActivity() {
  const { t, number, dateTime } = useLanguage();
  const [data, setData] = useState<GitHubData | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [fetchedAt, setFetchedAt] = useState<number | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "400px 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!shouldLoad) return;

    const controller = new AbortController();
    let active = true;

    fetchGitHubData(siteConfig.githubUsername, controller.signal)
      .then((result) => {
        if (!active) return;
        setData(result);
        setFetchedAt(Date.now());
        setStatus("success");
      })
      .catch((error: unknown) => {
        if (!active) return;
        if (error instanceof DOMException && error.name === "AbortError") return;
        setStatus("error");
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [shouldLoad, reloadKey]);

  const retry = useCallback(() => {
    setStatus("idle");
    setReloadKey((key) => key + 1);
  }, []);

  const contributions = data?.contributions ?? null;
  const contributionDays = useMemo(
    () => data?.contributions?.contributions ?? [],
    [data?.contributions],
  );
  const weeks = useMemo(() => buildWeeks(contributionDays), [contributionDays]);
  const totalContributions = useMemo(() => {
    if (!contributions) return 0;
    if (typeof contributions.total?.lastYear === "number") {
      return contributions.total.lastYear;
    }
    return contributions.contributions.reduce((sum, day) => sum + day.count, 0);
  }, [contributions]);

  const languages = useMemo(
    () => getLanguageBreakdown(data?.repos ?? []),
    [data?.repos],
  );
  const recentRepos = useMemo(
    () =>
      (data?.repos ?? [])
        .filter((repo) => !repo.fork && !repo.archived)
        .sort((a, b) => +new Date(b.updated_at) - +new Date(a.updated_at))
        .slice(0, 5),
    [data?.repos],
  );

  const loading = status === "loading" || status === "idle";
  const failed = status === "error";

  return (
    <section
      ref={sectionRef}
      aria-labelledby="github-title"
      className="section pt-0 lg:pt-0"
    >
      <div className="container-page">
        <SectionHeading
          id="github-title"
          index="08"
          eyebrowKey="github.eyebrow"
          titleKey="github.title"
          subtitleKey="github.subtitle"
        />

        <Reveal delay={0.05}>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 text-[10px] font-medium text-muted-foreground">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-pulse-soft rounded-full bg-emerald-500" />
                <span className="relative inline-flex size-1.5 rounded-full bg-emerald-500" />
              </span>
              <span>{t("github.liveLabel")}</span>
              {fetchedAt ? (
                <span className="text-muted-foreground/60">
                  · {t("github.lastUpdated", { time: dateTime(fetchedAt) })}
                </span>
              ) : null}
            </span>
            <a
              href={siteConfig.github}
              {...externalLinkProps}
              aria-label={t("github.profileAria")}
              className={buttonStyles({
                variant: "ghost",
                size: "sm",
                className: "h-8 gap-1.5 px-2 text-[11px]",
              })}
            >
              <FaGithub className="size-3.5" aria-hidden="true" />
              @{siteConfig.githubUsername}
              <ArrowUpRight className="size-3" aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <StatTile
            icon={FolderGit2}
            value={data?.profile.public_repos ?? 0}
            label={t("github.stats.repos")}
            loading={loading}
          />
          <StatTile
            icon={Users}
            value={data?.profile.followers ?? 0}
            label={t("github.stats.followers")}
            loading={loading}
          />
          <StatTile
            icon={UserPlus}
            value={data?.profile.following ?? 0}
            label={t("github.stats.following")}
            loading={loading}
          />
          <StatTile
            icon={Flame}
            value={totalContributions}
            label={t("github.stats.contributions")}
            loading={loading}
          />
        </div>

        {failed ? (
          <Reveal delay={0.05}>
            <div className="card-surface mt-4 flex flex-col items-start justify-between gap-4 rounded-xl p-6 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-muted/60 text-muted-foreground">
                  <Info className="size-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-foreground">
                    {t("github.errorTitle")}
                  </h3>
                  <p className="mt-1 max-w-xl text-[12px] leading-relaxed text-muted-foreground">
                    {t("github.errorText")}
                  </p>
                </div>
              </div>
              <div className="flex shrink-0 gap-2">
                <button
                  type="button"
                  onClick={retry}
                  className={buttonStyles({ variant: "secondary", size: "sm" })}
                >
                  <RefreshCw aria-hidden="true" />
                  {t("common.retry")}
                </button>
                <a
                  href={siteConfig.github}
                  {...externalLinkProps}
                  className={buttonStyles({ size: "sm" })}
                >
                  {t("common.viewProfile")}
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>
        ) : (
          <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="min-w-0 space-y-4">
              <Reveal delay={0.05}>
                <div className="card-surface overflow-hidden rounded-xl p-5">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="text-[13px] font-semibold text-foreground">
                        {t("github.contributionsTitle")}
                      </h3>
                      <p className="mt-0.5 text-[11px] text-muted-foreground">
                        {loading
                          ? t("github.loading")
                          : contributions
                            ? t("github.contributionsSummary", {
                                count: number(totalContributions),
                              })
                            : t("github.contributionsEmpty")}
                      </p>
                    </div>
                    <span className="font-mono text-[9px] text-muted-foreground/60">
                      365D
                    </span>
                  </div>

                  {loading ? (
                    <div className="mt-5 flex gap-[3px] overflow-hidden" aria-hidden="true">
                      {Array.from({ length: 40 }).map((_, weekIndex) => (
                        <div key={weekIndex} className="flex flex-col gap-[3px]">
                          {Array.from({ length: 7 }).map((__, dayIndex) => (
                            <span
                              key={dayIndex}
                              className="size-[8px] animate-shimmer rounded-[2px] bg-muted sm:size-[9px]"
                            />
                          ))}
                        </div>
                      ))}
                    </div>
                  ) : weeks.length > 0 ? (
                    <div className="scrollbar-none mt-5 overflow-x-auto pb-1">
                      <div
                        role="img"
                        aria-label={t("github.contributionsSummary", {
                          count: number(totalContributions),
                        })}
                        className="flex w-max gap-[3px]"
                      >
                        {weeks.map((week, weekIndex) => (
                          <div key={weekIndex} className="flex flex-col gap-[3px]">
                            {week.map((day, dayIndex) =>
                              day ? (
                                <span
                                  key={day.date}
                                  title={t("a11y.githubContribution", {
                                    date: day.date,
                                    count: day.count,
                                  })}
                                  className={cn(
                                    "size-[8px] rounded-[2px] sm:size-[9px]",
                                    contributionLevels[Math.min(day.level, 4)],
                                  )}
                                />
                              ) : (
                                <span
                                  key={`empty-${weekIndex}-${dayIndex}`}
                                  className="size-[8px] sm:size-[9px]"
                                />
                              ),
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <p className="mt-5 rounded-lg border border-dashed border-border p-4 text-center text-[11px] text-muted-foreground">
                      {t("github.contributionsEmpty")}
                    </p>
                  )}

                  <div className="mt-3 flex items-center justify-between gap-2">
                    <span className="text-[9px] text-muted-foreground/60">
                      {t("github.liveLabel")}
                    </span>
                    <span className="flex items-center gap-1 text-[9px] text-muted-foreground/70">
                      {t("github.less")}
                      {contributionLevels.map((level) => (
                        <span key={level} className={cn("size-[8px] rounded-[2px]", level)} />
                      ))}
                      {t("github.more")}
                    </span>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                <div className="card-surface rounded-xl p-5">
                  <h3 className="text-[13px] font-semibold text-foreground">
                    {t("github.languagesTitle")}
                  </h3>
                  {loading ? (
                    <div className="mt-4 space-y-3" aria-hidden="true">
                      {Array.from({ length: 4 }).map((_, index) => (
                        <div key={index} className="h-3 animate-shimmer rounded bg-muted" />
                      ))}
                    </div>
                  ) : languages.length > 0 ? (
                    <ul className="mt-4 space-y-3">
                      {languages.map((language) => (
                        <li key={language.language}>
                          <div className="flex items-center justify-between text-[10.5px]">
                            <span className="font-medium text-foreground/80">
                              {language.language}
                            </span>
                            <span className="text-muted-foreground">
                              {t("github.reposCount", { count: language.count })}
                            </span>
                          </div>
                          <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-muted">
                            <div
                              className="h-full rounded-full bg-[linear-gradient(90deg,var(--primary),var(--accent))]"
                              style={{ width: `${Math.max(language.percent, 4)}%` }}
                            />
                          </div>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-4 text-[11px] text-muted-foreground">
                      {t("github.contributionsEmpty")}
                    </p>
                  )}
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.12}>
              <div className="card-surface h-full min-w-0 rounded-xl p-5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-[13px] font-semibold text-foreground">
                    {t("github.activityTitle")}
                  </h3>
                  <FaGithub className="size-4 text-muted-foreground" aria-hidden="true" />
                </div>

                {loading ? (
                  <div className="mt-4 space-y-3" aria-hidden="true">
                    {Array.from({ length: 4 }).map((_, index) => (
                      <div key={index} className="rounded-lg border border-border p-3">
                        <div className="h-3 w-1/2 animate-shimmer rounded bg-muted" />
                        <div className="mt-2 h-2 w-3/4 animate-shimmer rounded bg-muted" />
                      </div>
                    ))}
                  </div>
                ) : recentRepos.length > 0 ? (
                  <ul className="mt-3 divide-y divide-border/70">
                    {recentRepos.map((repo) => (
                      <li key={repo.id}>
                        <a
                          href={repo.html_url}
                          {...externalLinkProps}
                          aria-label={t("github.repoAria", { name: repo.name })}
                          className="group/repo block rounded-lg px-1 py-3 transition-colors hover:bg-muted/30"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span className="font-mono text-[11.5px] font-semibold text-foreground group-hover/repo:text-primary">
                              {repo.name}
                            </span>
                            <ArrowUpRight
                              className="mt-0.5 size-3 shrink-0 text-muted-foreground/50 transition-transform group-hover/repo:-translate-y-0.5 group-hover/repo:translate-x-0.5 group-hover/repo:text-primary"
                              aria-hidden="true"
                            />
                          </div>
                          <p className="mt-1 line-clamp-1 text-[10.5px] text-muted-foreground">
                            {repo.description || t("github.noDescription")}
                          </p>
                          <div className="mt-1.5 flex items-center gap-3 text-[9.5px] text-muted-foreground/70">
                            {repo.language ? (
                              <span className="flex items-center gap-1.5">
                                <span className="size-1.5 rounded-full bg-primary/80" />
                                {repo.language}
                              </span>
                            ) : null}
                            <span className="flex items-center gap-1">
                              <Star className="size-2.5" aria-hidden="true" />
                              {number(repo.stargazers_count)}
                            </span>
                            <span className="flex items-center gap-1">
                              <GitFork className="size-2.5" aria-hidden="true" />
                              {number(repo.forks_count)}
                            </span>
                          </div>
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="mt-4 rounded-lg border border-dashed border-border p-4 text-center">
                    <p className="text-[11px] text-muted-foreground">
                      {t("github.errorText")}
                    </p>
                    <a
                      href={siteConfig.github}
                      {...externalLinkProps}
                      className={buttonStyles({
                        variant: "secondary",
                        size: "sm",
                        className: "mt-3",
                      })}
                    >
                      {t("common.viewAllRepos")}
                    </a>
                  </div>
                )}

                <a
                  href={`${siteConfig.github}?tab=repositories`}
                  {...externalLinkProps}
                  className={buttonStyles({
                    variant: "outline",
                    size: "sm",
                    className: "mt-4 w-full",
                  })}
                >
                  {t("common.viewAllRepos")}
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          </div>
        )}
      </div>
    </section>
  );
}
