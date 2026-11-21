import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import NativeBannerAd from "@/components/NativeBannerAd";
import { JsonLd } from "@/components/JsonLd";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import { buildBreadcrumbSchema, generateFAQSchema, generateSEOMetadata } from "@/lib/seo";
import charactersData from "@/data/characters.json";
import recruitmentData from "@/data/recruitment.json";

const characters = charactersData.characters;
const factions = charactersData.factions;
const recruits = recruitmentData.recruits;

const permanent = characters.filter((character) => character.playable);
const guests = characters.filter((character) => character.guest);
const routeArmies = Array.from(
  new Set(permanent.filter((character) => character.kind === "route-army").map((character) => character.army))
);
const clans = Array.from(
  new Set(permanent.filter((character) => character.kind === "recruitable").map((character) => character.army))
);
const factionArmies = Array.from(new Set(factions.map((entry) => entry.faction)));

const FAQS = [
  {
    question: "How do you recruit characters in Fortune\u0027s Weave?",
    answer:
      "Recruitment requirements appear in the Character Info screen when you speak to a unit in Dagsion. They list a Bond Level and a Renown Level, and some units additionally end in a negotiation dialogue where the right choices have to be picked. If a unit shows no requirement list, that unit cannot be recruited.",
  },
  {
    question: "What is the difference between Bond Level and Renown Level?",
    answer:
      "Renown Level is the account-wide progression stat, raised by story missions, subquests and Flame Lord specific tasks. Bond Level measures how close your Flame Lord is to the unit being recruited, starts at level 1 for everyone, and is raised by gifts, meals, the Theater and time spent together.",
  },
  {
    question: "Why do the same characters cost different amounts on different routes?",
    answer:
      "Because the requirements are route-specific. Tialla, for example, needs Support Level 3 and Renown 8 with a Hard negotiation when you play Dietrich, but Support Level 3 and Renown 7 when you play Theodora. The table on this page is keyed by both the recruit and the Flame Lord you are playing.",
  },
  {
    question: "Which route can recruit the most units?",
    answer:
      "Going by the requirement rows published by the sources checked, Cai currently has the largest recorded set of recruitment entries, but that reflects how thoroughly each route has been written up rather than a claim that one path is better supplied. Every route army can also recruit the four unaffiliated clans.",
  },
  {
    question: "How do I recruit Dante in Fortune\u0027s Weave?",
    answer:
      "Dante is a recruitable writer in the Fiery Mane. Two community guides disagree on the exact terms as of November 21, 2026: Nightly Gaming Binge lists Support Level two with a Hard negotiation on Cai\u0027s route and a Renown Level ten requirement, while Fextralife lists Part I Chapter five, Support Level three and an eight thousand gold payment on that same route. The two guides also differ on Dietrich, Leda and Theodora. We publish both figures side by side rather than pick one, and neither is an official Nintendo value: check Dante\u0027s Character Info screen in Dagsion before spending gold.",
  },
  {
    question: "Is it better to recruit characters as early as possible?",
    answer:
      "No stat bonus has been shown for recruiting a unit early. A detailed recruitment guide maintained by Output Lag and checked against patch one point one reports that early recruits simply get more chapters to gain levels, weapon ranks and Support; it does not give them inherently better growths. Recruit when the requirement is convenient for your route, and use the in-game Character Info screen as the final word on the current numbers.",
  },
];

export const metadata: Metadata = generateSEOMetadata({
  title: "Characters and Recruitment",
  description:
    "Every Fire Emblem: Fortune\u0027s Weave recruit, the route armies, the Heroic Games clans, and the Bond and Renown requirements per route.",
  path: "/characters/",
});

export default function CharactersPage() {
  const breadcrumb = buildBreadcrumbSchema([
    { name: "Home", item: "/" },
    { name: "Characters", item: "/characters/" },
  ]);

  return (
    <>
      <JsonLd data={[breadcrumb, generateFAQSchema(FAQS)]} />
      <PageHeader
        title="Characters and Recruitment"
        description="Route armies, the unaffiliated clans, and the Bond, Renown and negotiation requirements that decide who joins you on which path."
        path="/characters/"
      />
      <main className="container-site space-y-12 pb-16">
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            How recruitment works
          </h2>
          <p>
            Recruiting a unit in Fire Emblem: Fortune&apos;s Weave comes down to a requirements list
            shown in the Character Info screen when you speak to them in Dagsion. A typical list names a
            Bond Level, a Renown Level and sometimes a negotiation test. If the screen shows no
            requirements at all, that unit is not recruitable and there is nothing to grind towards.
          </p>
          <p>
            Renown Level is the account-wide progression stat. Story missions, subquests and the Flame
            Lord specific tasks raise it, which is why Leda&apos;s performances and Theodora&apos;s
            equivalent activities matter beyond flavour. Bond Level is different: it measures how close
            your Flame Lord is to that specific unit, every character starts at level 1, and gifts are
            what open the process. One gift is enough to begin, after which meals become available, and
            once Renown is high enough the Theater opens up as a second activity.
          </p>
          <p>
            Bond Level 2 arrives fairly quickly. Bond Level 3 is the wall: it costs time, money for
            meals and patience, and several units gate permanently behind it because their requirement
            list asks for Support Level 3 before any negotiation can start. Some units also show question
            marks instead of a number, which means the story has to move forward before the requirement
            becomes visible.
          </p>
        </section>

        {/* 黄金次屏 Adsterra 原生信息流广告位 */}
        <NativeBannerAd />

        {/* Tactical Video Guide & Recruitment Breakdown */}
        <section className="space-y-6 rounded-2xl border border-white/10 bg-[#1b2130]/70 p-6 shadow-xl backdrop-blur-sm sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#d3b475] uppercase">
                <span className="h-2 w-2 rounded-full bg-[#d3b475] animate-pulse" />
                Verified Video Intel &middot; Audio Transcript
              </span>
              <h2 className="mt-1 text-xl font-bold text-white sm:text-2xl">
                Character Recruitment &amp; Roster Building Masterclass
              </h2>
            </div>
            <div className="text-xs text-zinc-600 dark:text-zinc-400">
              Coverage by <span className="font-medium text-zinc-200">IGN</span> &middot; Verified English Captions
            </div>
          </div>

          <div className="mx-auto max-w-3xl overflow-hidden rounded-xl">
            <YouTubeEmbed
              videoId="_2aEuVhvNKE"
              title="Fire Emblem: Fortune's Weave - How to Recruit the Best Characters"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 pt-2 md:grid-cols-3">
            <div className="rounded-xl border border-white/5 bg-black/40 p-4 space-y-2">
              <span className="text-xs font-mono font-bold text-[#d3b475] uppercase tracking-wider">
                01 &middot; 4-Stage Funnel
              </span>
              <h3 className="text-sm font-semibold text-white">The Recruitment Sequence</h3>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Check Character Info in Dagsion. Recruitment requires meeting a Renown rank gate, unlocking the dialogue with a preferred gift, sharing inn meals to build Bond Level 2 or 3, and passing an exit negotiation test.
              </p>
            </div>
            <div className="rounded-xl border border-white/5 bg-black/40 p-4 space-y-2">
              <span className="text-xs font-mono font-bold text-[#d3b475] uppercase tracking-wider">
                02 &middot; Standout Recruits
              </span>
              <h3 className="text-sm font-semibold text-white">Key High-Value Units</h3>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Prioritize Bandits (unlocked after tournament qualifier as the premier Charioteer), Neza (high-speed double-striking Myrmidon), and Sophia (dedicated healer whose <em>Healing Knowledge</em> adds +10 HP to every heal).
              </p>
            </div>
            <div className="rounded-xl border border-white/5 bg-black/40 p-4 space-y-2">
              <span className="text-xs font-mono font-bold text-[#d3b475] uppercase tracking-wider">
                03 &middot; Split-Force Depth
              </span>
              <h3 className="text-sm font-semibold text-white">Multi-Front Readiness</h3>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Late-game chapters frequently force your army onto divided combat fronts. Recruit backup duplicates of core functional roles—especially secondary healers, defense tanks, and high-mobility cavalry—so neither wing collapses.
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            The roster at a glance
          </h2>
          <p>
            The roster splits three ways. There are {permanent.length} permanent recruits, made up of{" "}
            {permanent.filter((character) => character.kind === "route-army").length} units who belong
            to one of the four route armies and {permanent.filter((character) => character.kind === "recruitable").length}{" "}
            units who fight for one of the unaffiliated clans and can be picked up regardless of which
            Flame Lord you chose. Separately, {guests.length} characters appear as temporary Guest
            units, and {factions.length} further characters are recorded as members of named faction
            armies rather than as recruits.
          </p>
          <p>
            Seven further units appear on the published growth tables without a line in the roster
            snapshot this database was built from: Sofia and Centurio of the Dagdan Empire, Nathan and
            Creek of the Kingdom of Arago, and Tahonia, Aswan and Klapka, who join during Part 3. Their
            stats are recorded on the{" "}
            <a href="/growth-rates/" className="underline">
              growth rate page
            </a>{" "}
            under the faction each one arrives with; their recruitment windows are still open items
            here, which is why they are noted rather than listed as confirmed recruits.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            The four route armies
          </h2>
          <p>
            Each Flame Lord leads an army that forms automatically at the start of their path, and a
            few members of each army can be pulled across to other paths later.
          </p>
          <div className="space-y-4">
            {routeArmies.map((army) => (
              <article
                key={army}
                className="rounded-lg border border-gray-200 p-5 dark:border-gray-800"
              >
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">{army}</h3>
                <ul className="mt-3 space-y-1 text-sm text-gray-700 dark:text-gray-300">
                  {permanent
                    .filter((character) => character.army === army)
                    .map((character) => (
                      <li key={character.id}>
                        <span className="font-medium text-gray-900 dark:text-gray-100">
                          {character.name}
                        </span>
                        {character.recruitableElsewhere
                          ? " - can also be recruited to another path"
                          : ""}
                      </li>
                    ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            The unaffiliated clans
          </h2>
          <p>
            These units compete in the Heroic Games and afterwards can be recruited by any Flame Lord,
            which makes them the most reliable way to fill a gap in a roster regardless of route.
          </p>
          <div className="space-y-4">
            {clans.map((clan) => (
              <article
                key={clan}
                className="rounded-lg border border-gray-200 p-5 dark:border-gray-800"
              >
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">{clan}</h3>
                <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
                  {permanent
                    .filter((character) => character.army === clan)
                    .map((character) => character.name)
                    .join(", ")}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            Recruitment requirements by route
          </h2>
          <p>
            The rows below are keyed by both the unit being recruited and the Flame Lord you are
            playing, because the same recruit costs different amounts on different paths. Only rows the
            sources label with an explicit route are listed; where a requirement is not recorded, that
            is stated rather than filled in.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="border-b border-gray-300 text-left dark:border-gray-700">
                  <th className="py-2 pr-4">Recruit</th>
                  <th className="py-2 pr-4">Playing as</th>
                  <th className="py-2 pr-4">Support</th>
                  <th className="py-2 pr-4">Renown</th>
                  <th className="py-2">Negotiation</th>
                </tr>
              </thead>
              <tbody>
                {recruits.map((row) => (
                  <tr key={row.id} className="border-b border-gray-200 dark:border-gray-800">
                    <td className="py-2 pr-4 font-medium text-gray-900 dark:text-gray-100">
                      {row.character}
                    </td>
                    <td className="py-2 pr-4">{row.playingAs}</td>
                    <td className="py-2 pr-4">
                      {row.supportLevelRequired === null ? "Not recorded" : row.supportLevelRequired}
                    </td>
                    <td className="py-2 pr-4">
                      {row.renownLevelRequired === null ? "Not recorded" : row.renownLevelRequired}
                    </td>
                    <td className="py-2">{row.negotiation || "Not recorded"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            Named faction armies
          </h2>
          <p>
            The roster page also lists {factions.length} further named characters who serve a named army
            rather than appearing on the playable roster. The four Obelisk armies belong to the four
            Flame Lords - Fox to Cai, Lion to Dietrich, Wolf to Theodora and Eagle to Leda - while Strife
            is the Part II war army, which is why these names matter for placing who is on whose side
            rather than for recruitment.
          </p>
          <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
            {factionArmies.map((army) => (
              <li key={army}>
                <span className="font-medium text-gray-900 dark:text-gray-100">
                  {army}
                  {factions.find((entry) => entry.faction === army && entry.obeliskOwner !== "")
                    ? " (" +
                      factions.find((entry) => entry.faction === army && entry.obeliskOwner !== "")
                        ?.obeliskOwner +
                      ")"
                    : ""}
                </span>
                :{" "}
                {factions
                  .filter((entry) => entry.faction === army)
                  .map((entry) => entry.name)
                  .join(", ")}
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-5 rounded-2xl border border-white/10 bg-[#1b2130]/70 p-6 shadow-xl backdrop-blur-sm sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#d3b475] uppercase">
                <span className="h-2 w-2 rounded-full bg-[#d3b475] animate-pulse" />
                Video intel &middot; creator walkthrough
              </span>
              <h2 className="mt-1 text-xl font-bold text-white sm:text-2xl">
                Giants' Meat and the Goliath recruitment
              </h2>
            </div>
            <div className="text-xs text-zinc-600 dark:text-zinc-400">
              <span className="font-medium text-zinc-200">TrophyLink</span> &middot;{" "}
              <span className="font-mono">vzpSxkfWL_Y</span>
            </div>
          </div>
          <div className="mx-auto max-w-3xl overflow-hidden rounded-xl">
            <YouTubeEmbed videoId="vzpSxkfWL_Y" title="Fire Emblem Fortune's Weave / Where To Find Giant's Meat To Recruit Goliath / Guide" />
          </div>
          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            Where the giants' meat comes from and how three pieces turn into the Goliath recruitment, which is the route the materials page files under that item.
          </p>
        </section>
        <section className="space-y-5 rounded-2xl border border-white/10 bg-[#1b2130]/70 p-6 shadow-xl backdrop-blur-sm sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#d3b475] uppercase">
                <span className="h-2 w-2 rounded-full bg-[#d3b475] animate-pulse" />
                Video intel &middot; recruitment breakdown
              </span>
              <h2 className="mt-1 text-xl font-bold text-white sm:text-2xl">
                Renown gates, read off a community sheet
              </h2>
            </div>
            <div className="text-xs text-zinc-600 dark:text-zinc-400">
              <span className="font-medium text-zinc-200">Matt & Yunie</span> &middot;{" "}
              <span className="font-mono">LJAojJN2rgU</span>
            </div>
          </div>
          <div className="mx-auto max-w-3xl overflow-hidden rounded-xl">
            <YouTubeEmbed videoId="LJAojJN2rgU" title="Fire Emblem Fortune's Weave BEST Characters TIER-LIST & Recruitment Guide" />
          </div>
          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            {"A recruitment and ranking walkthrough whose English captions were transcribed on 2026-09-30. The useful part is the gate rather than the ranking: the creator shows that recruits open at set Renown levels, that he was seeing names unlock from the low single digits upward and several more by Renown seven, and that support can be farmed to level three quickly instead of chapter by chapter. He is reading a community spreadsheet on screen rather than an in-game screen, so those figures are quoted rather than measured, which is why the table on this page stays the record."}
          </p>
        </section>
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            Frequently asked questions
          </h2>
          <dl className="space-y-5">
            {FAQS.map((item) => (
              <div key={item.question}>
                <dt className="font-semibold text-gray-900 dark:text-gray-100">{item.question}</dt>
                <dd className="mt-1 text-gray-700 dark:text-gray-300">{item.answer}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Quick answers</h2>
          <p>
The Fire Emblem: Fortune&apos;s Weave characters on this page are grouped by the army they join, and Fire Emblem: Fortune&apos;s Weave recruitment is keyed by the Flame Lord you are playing rather than by one universal price. Looking for a Fortune&apos;s Weave tier list or a Fire Emblem: Fortune&apos;s Weave character tier list? That is a judgement call rather than a fact, so this page records roles and requirements instead of ranking them.
          </p>
        </section>
      
        {/* Video intel - Lucky Crit - verified English captions - transcribed 2026-10-01 */}
        <section className="space-y-5 rounded-2xl border border-white/10 bg-[#1b2130]/70 p-6 shadow-xl backdrop-blur-sm sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#d3b475] uppercase">
                <span className="h-2 w-2 rounded-full bg-[#d3b475] animate-pulse" />
                Video intel &middot; creator walkthrough
              </span>
              <h2 className="mt-1 text-xl font-bold text-white sm:text-2xl">
                All Fortune's Weave Playable Characters (So Far)
              </h2>
            </div>
            <div className="text-xs text-zinc-600 dark:text-zinc-400">
              <span className="font-medium text-zinc-200">Lucky Crit</span> &middot;{" "}
              <span className="font-mono">nGaZZ4QxxkU</span>
            </div>
          </div>
          <div className="mx-auto max-w-3xl overflow-hidden rounded-xl">
            <YouTubeEmbed
              videoId="nGaZZ4QxxkU"
              title="All Fortune's Weave Playable Characters (So Far)"
            />
          </div>
          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            The video walks through every playable character available so far in Fortune's Weave, framing the four main factions (Reberra Winds, Dim Lamin, Magara's Beacon and Rose Tempest) as the lens for deciding who to recruit.
          </p>
        </section>


        {/* Video intel - Faz Faz - verified English captions - transcribed 2026-10-01 */}
        <section className="space-y-5 rounded-2xl border border-white/10 bg-[#1b2130]/70 p-6 shadow-xl backdrop-blur-sm sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#d3b475] uppercase">
                <span className="h-2 w-2 rounded-full bg-[#d3b475] animate-pulse" />
                Video intel &middot; creator walkthrough
              </span>
              <h2 className="mt-1 text-xl font-bold text-white sm:text-2xl">
                ALL Timeskip character designs - Fire Emblem Fortune's Weave
              </h2>
            </div>
            <div className="text-xs text-zinc-600 dark:text-zinc-400">
              <span className="font-medium text-zinc-200">Faz Faz</span> &middot;{" "}
              <span className="font-mono">tV3-dkUfjlU</span>
            </div>
          </div>
          <div className="mx-auto max-w-3xl overflow-hidden rounded-xl">
            <YouTubeEmbed
              videoId="tV3-dkUfjlU"
              title="ALL Timeskip character designs - Fire Emblem Fortune's Weave"
            />
          </div>
          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            A showcase of the timeskip character designs, presenting the redesigned look each unit takes after the time jump in Fortune's Weave.
          </p>
        </section>

        {/* Video intel: tZuC4wKF9qg — Jay Dunna — verified English captions — transcribed 2026-10-10 */}
        <section className="space-y-5 rounded-2xl border border-white/10 bg-[#1b2130]/70 p-6 shadow-xl backdrop-blur-sm sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#d3b475] uppercase">
                <span className="h-2 w-2 rounded-full bg-[#d3b475] animate-pulse" />
                Video intel &middot; verified English captions
              </span>
              <h2 className="mt-1 text-xl font-bold text-white sm:text-2xl">A spoiler-free tier list of every character</h2>
            </div>
            <div className="text-xs text-zinc-600 dark:text-zinc-400">
              Coverage by <span className="font-medium text-zinc-200">Jay Dunna</span> &middot;{" "}
              <span className="font-mono">tZuC4wKF9qg</span>
            </div>
          </div>

          <div className="mx-auto max-w-3xl overflow-hidden rounded-xl">
            <YouTubeEmbed videoId="tZuC4wKF9qg" title="EVERY CHARACTER RANKED in Fire Emblem: Fortune's Weave (Tier List)" />
          </div>

          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            Jay Dunna ranks all recorded characters from best to worst using their part-one appearances, after a hard-mode clear with no spoilers. The ranking leans on base stat totals and per-character abilities more than the raw totals alone — he notes some units with very high totals underperform, and that RNG can skew individual level-ups. The useful takeaway is which lords have extreme stat outliers and how affinity and route choice reshape a unit.
          </p>

          <div className="mt-4 rounded-xl border border-white/10 bg-black/20 p-4">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#d3b475]">Caption highlights</p>
            <ul className="list-disc space-y-1 pl-5 text-sm leading-relaxed text-zinc-300">
              <li>The list is built on part-one stats and a hard-mode playthrough, not endgame spoilers.</li>
              <li>Base stat total is not destiny: a few units with the highest totals underperform, and RNG can swing individual level-ups.</li>
              <li>The four lords are compared on where their stats cluster (one balanced, one speed-focused, one magic-leaning, and so on).</li>
              <li>Route choice and class change matter more than the headline tier for most recruits.</li>
            </ul>
            <p className="mt-3 text-xs text-zinc-600 dark:text-zinc-400">Summarised from the creator&apos;s auto-generated English captions and reworded; treat names and figures as the creator&apos;s wording rather than checked values.</p>
          </div>
        </section>

        <section className="space-y-6 rounded-2xl border border-white/10 bg-[#1b2130]/70 p-6 shadow-xl backdrop-blur-sm sm:p-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            Route-by-route recruitment tier lists (creator picks)
          </h2>
          <p>
            These community tier lists rank who is worth recruiting early on a given Flame Lord's path.
            They are one creator's opinions from an early-hard-mode playthrough, not official rankings or settled stats;
            use the per-route requirement table above as the source of truth for who you can actually recruit.
          </p>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <YouTubeEmbed
                videoId="lj-RO6CyAXo"
                title="CAI Recruitment TIER LIST – Fire Emblem: Fortune's Weave"
              />
              <p className="text-xs text-zinc-600 dark:text-zinc-400">Jay Dunna ranks recruits for Cai. Captions highlight Noctula as an early renown-four pickup with Warrior's Clarity, and an early Guzran as a physical crit dealer.</p>
            </div>
            <div className="space-y-2">
              <YouTubeEmbed
                videoId="mvbw3XxlW9g"
                title="LEDA Recruitment TIER LIST - Fire Emblem: Fortune's Weave"
              />
              <p className="text-xs text-zinc-600 dark:text-zinc-400">Jay Dunna ranks recruits for Leda. Captions note Katana works best as a mage with Excalibur, Physic and Warp rather than as a Wing Soldier.</p>
            </div>
          </div>
          <p className="text-xs text-zinc-600 dark:text-zinc-400">Creator opinions summarised from auto-generated English captions, seen 21 November 2026; names and values reflect the creator's wording.</p>
        </section>

      </main>
    </>
  );
}
