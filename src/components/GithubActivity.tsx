import { site } from "@/lib/site";
import { GithubGrid } from "./GithubGrid";

type Day = { date: string; count: number; level: number };

const API = process.env.GH_CONTRIB_URL ?? "https://github-contributions-api.jogruber.de/v4";

async function load(user: string): Promise<Day[] | null> {
  try {
    const res = await fetch(`${API}/${user}?y=last`, { next: { revalidate: 60 * 60 * 12 } });
    if (!res.ok) return null;
    const json = (await res.json()) as { contributions?: Day[] };
    return json.contributions?.length ? json.contributions : null;
  } catch {
    return null;
  }
}

/** GitHub contribution graph (last 12 months). Hidden if the data can't be fetched. */
export async function GithubActivity() {
  const user = site.github.split("/").filter(Boolean).pop()!;
  const days = await load(user);
  if (!days) return null;

  const total = days.reduce((n, d) => n + d.count, 0);
  const lead = new Date(days[0].date + "T00:00:00Z").getUTCDay(); // empty cells before first day

  return (
    <div className="gh reveal">
      <div className="gh-head">
        <span><b>{total.toLocaleString("en-US")}</b> contributions in the last year</span>
        <a href={site.github} target="_blank" rel="noopener noreferrer">@{user} {"\u2197"}</a>
      </div>
      <GithubGrid days={days} lead={lead} user={user} total={total} />
    </div>
  );
}