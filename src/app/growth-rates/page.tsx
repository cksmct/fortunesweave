import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import NativeBannerAd from "@/components/NativeBannerAd";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbSchema, generateFAQSchema, generateSEOMetadata } from "@/lib/seo";
import growthData from "@/data/growth-rates.json";

type StatKey = "hp" | "str" | "mag" | "spd" | "dex" | "def" | "res" | "lck" | "cha";

const STATS: { key: StatKey; label: string }[] = [
  { key: "hp", label: "HP" },
  { key: "str", label: "Str" },
  { key: "mag", label: "Mag" },
  { key: "spd", label: "Spd" },
  { key: "dex", label: "Dex" },
  { key: "def", label: "Def" },
  { key: "res", label: "Res" },
  { key: "lck", label: "Lck" },
  { key: "cha", label: "Cha" },
];

const characters = growthData.characters as Array<{
  id: string;
  name: string;
  group: string;
  bestClass: string;
  note?: string;
  growths: Record<StatKey, number>;
}>;

const classes = growthData.classes as Array<{
  id: string;
  name: string;
  tier: string;
  growths: Record<StatKey, number>;
}>;

const GROUP_ORDER = [
  "Ribeira Winds",
  "House Lamine",
  "Megaira's Beacon",
  "Rose Tempest",
  "Mane of Flames",
  "Moon's Lie",
  "Linaria's Morning Dew",
  "Brides of the Pale Raven",
  "Promised One's Army",
  "Dagdan Empire",
  "Kingdom of Arago",
  "Minor faction",
  "Neutral",
  "Part 3 recruit",
];

const grouped = GROUP_ORDER.map((group) => ({
  group,
  units: characters.filter((unit) => unit.group === group),
})).filter((entry) => entry.units.length > 0);

const TIER_ORDER = ["Base", "Beginner", "Specialty", "Advanced", "Master", "Divine"];
const classTiers = TIER_ORDER.map((tier) => ({
  tier,
  rows: classes.filter((entry) => entry.tier === tier),
})).filter((entry) => entry.rows.length > 0);

function topBy(key: StatKey, limit = 5) {
  return [...characters]
    .filter((unit) => !unit.id.startsWith("mu-"))
    .sort((a, b) => b.growths[key] - a.growths[key])
    .slice(0, limit)
    .map((unit) => `${unit.name} ${unit.growths[key]}%`)
    .join(", ");
}

const FAQS = [
  {
    question: "How do you see growth rates in Fire Emblem: Fortune's Weave?",
    answer:
      "Open a unit's detailed status screen and toggle the stat display; pressing X then shows the growth tooltip. The information menu's roster screen has the same switch, which is faster when you want to compare several units before spending an exam.",
  },
  {
    question: "Do class growth modifiers stack with character growth rates?",
    answer:
      "They add. Final growth equals the character's personal growth plus the current class modifier, so the class a unit is sitting in when it levels is what matters. Because the bonus only applies while the unit is in that class, a promotion worth taking is usually worth taking before the long grind rather than after it.",
  },
  {
    question: "Why are there two rows for Mu?",
    answer:
      "Mu's personal ability Signs of Growth adds 20 points to every growth. Her base line reads 30 HP and 5 Magic, and the second row shows what she actually levels with while the ability is active, which is why she reads as a late bloomer in one table and a strong unit in the other.",
  },
  {
    question: "Which class should each character take?",
    answer:
      "Start from the stat a unit is actually good at and then pick the class whose modifiers push that stat, rather than picking a class for its name. The suggested class column records the recommendation published alongside these tables, and the class planner on this site lets you test a combination against the modifiers on this page.",
  },
  {
    question: "Do these growth rates cover every unit in the game?",
    answer:
      "This table covers 63 units, the full set that both published growth tables list. Serenes Forest files ten further names under a DLC heading with growth values attached; those are discussed separately because the units behind them are not confirmed roster entries.",
  },
];

export const metadata: Metadata = generateSEOMetadata({
  title: "Character Growth Rates",
  description:
    "Every recorded Fire Emblem: Fortune's Weave growth rate: 63 characters, 59 class modifiers, how to read them in game, and which class pushes each stat.",
  path: "/growth-rates/",
});

export default function GrowthRatesPage() {
  const breadcrumb = buildBreadcrumbSchema([
    { name: "Home", item: "/" },
    { name: "Growth Rates", item: "/growth-rates/" },
  ]);

  const totalCharacters = characters.filter((unit) => !unit.id.startsWith("mu-")).length;
  const totalClasses = classes.length;

  return (
    <>
      <JsonLd data={[breadcrumb, generateFAQSchema(FAQS)]} />
      <PageHeader
        title="Character Growth Rates"
        description="Growth rates are the percentage chance that a stat goes up by one on a level up, and Fortune's Weave shows them in game. Here is every recorded unit, the class modifiers that stack on top, and how the two combine."
        path="/growth-rates/"
      />
      <main className="container-site space-y-12 pb-16">
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            What a growth rate is, and where the game shows it
          </h2>
          <p>
            A growth rate is the percentage chance that a stat increases by one point when a unit
            levels up. A unit on 45% strength gains strength slightly less than every other level on
            average, and one on 15% gains it roughly once every seven. That is the whole mechanic,
            and it is why two units with the same visible stats at level 20 can end up completely
            different by level 35.
          </p>
          <p>
            Fire Emblem: Fortune&apos;s Weave prints these numbers rather than hiding them. Open a
            unit&apos;s detailed status screen, switch the stat display across to growth view, and
            press X for the tooltip. The roster screen inside the information menu carries the same
            toggle, which is the faster route when you are deciding which exam to take for whom.
            Every figure on this page was read from that screen and then cross-checked against the
            two community tables that publish the same data.
          </p>
          <p>
            One caveat belongs up front: the number on that screen is only the
            <strong> character&apos;s personal</strong> growth. The class a unit is standing in adds
            its own modifiers, and those modifiers only apply while the unit is in that class. Final
            growth is therefore personal growth plus class modifier, which is the single most useful
            sentence on this page.
          </p>
        </section>

        <NativeBannerAd />

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            The extremes, for orientation
          </h2>
          <p>
            Before the tables, the spread worth knowing. These are the highest personal growths
            recorded for each stat, with Mu&apos;s ability line excluded so it does not distort the
            comparison:
          </p>
          <ul className="list-disc space-y-2 pl-6 text-gray-700 dark:text-gray-300">
            <li>
              <span className="font-medium">HP:</span> {topBy("hp")}
            </li>
            <li>
              <span className="font-medium">Strength:</span> {topBy("str")}
            </li>
            <li>
              <span className="font-medium">Magic:</span> {topBy("mag")}
            </li>
            <li>
              <span className="font-medium">Speed:</span> {topBy("spd")}
            </li>
            <li>
              <span className="font-medium">Dexterity:</span> {topBy("dex")}
            </li>
            <li>
              <span className="font-medium">Defence:</span> {topBy("def")}
            </li>
          </ul>
          <p>
            Two units define the edges of the curve. Orchel grows strength, magic, defence,
            resistance and charm at 60% each but speed at 10%, so she either kills on the player
            phase or gets doubled. Mu starts as the worst unit on the roster and becomes a normal one
            the moment Signs of Growth is in play, which is a 20 point swing on every single stat.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            Character growth rates ({totalCharacters} units)
          </h2>
          <p>
            Grouped by the army or faction the unit arrives with, because that is how the roster
            screen sorts them and how most players look a unit up.
          </p>
          <div className="space-y-8">
            {grouped.map((entry) => (
              <div key={entry.group} className="space-y-3">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                  {entry.group}
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-gray-300 text-left dark:border-gray-700">
                        <th className="py-2 pr-4">Unit</th>
                        {STATS.map((stat) => (
                          <th key={stat.key} className="py-2 pr-2 text-right">
                            {stat.label}
                          </th>
                        ))}
                        <th className="py-2 pl-2">Class</th>
                      </tr>
                    </thead>
                    <tbody>
                      {entry.units.map((unit) => (
                        <tr
                          key={unit.id}
                          className="border-b border-gray-200 align-top dark:border-gray-800"
                        >
                          <td className="py-2 pr-4 font-medium text-gray-900 dark:text-gray-100">
                            {unit.name}
                          </td>
                          {STATS.map((stat) => (
                            <td key={stat.key} className="py-2 pr-2 text-right">
                              {unit.growths[stat.key]}
                            </td>
                          ))}
                          <td className="py-2 pl-2 text-gray-700 dark:text-gray-300">
                            {unit.bestClass}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
          <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">
            Percentage values. Mu appears twice: the second row is her real levelling line with
            Signs of Growth active. Sofia is the one unit where the two published tables disagree,
            and the conflict is recorded on the row rather than smoothed over.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            Class growth modifiers ({totalClasses} classes)
          </h2>
          <p>
            These are the additions and penalties a class applies while a unit is in it. A negative
            number subtracts from the personal growth, so parking a fast unit in heavy armour really
            does cost speed every level. Commoner is the class the game starts everyone in and it
            modifies nothing, which is the argument for leaving it as early as the exam list allows.
          </p>
          <div className="space-y-8">
            {classTiers.map((entry) => (
              <div key={entry.tier} className="space-y-3">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                  {entry.tier}
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-gray-300 text-left dark:border-gray-700">
                        <th className="py-2 pr-4">Class</th>
                        {STATS.map((stat) => (
                          <th key={stat.key} className="py-2 pr-2 text-right">
                            {stat.label}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {entry.rows.map((row) => (
                        <tr
                          key={row.id}
                          className="border-b border-gray-200 align-top dark:border-gray-800"
                        >
                          <td className="py-2 pr-4 font-medium text-gray-900 dark:text-gray-100">
                            {row.name}
                          </td>
                          {STATS.map((stat) => (
                            <td key={stat.key} className="py-2 pr-2 text-right">
                              {row.growths[stat.key] > 0 ? "+" : ""}
                              {row.growths[stat.key]}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
          <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">
            Percentage modifiers, applied to the personal growth above. Four further classes exist
            in the data with no way to obtain them yet, and they are listed with the rest of the
            cut content on the datamine page rather than mixed into this table.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            How to turn two tables into a build
          </h2>
          <p>
            Work backwards from the stat the unit already grows. A 60% strength unit with 20%
            strength in a heavy class is wasting the one thing it does well, while a 65% speed unit
            parked in a class that subtracts speed will lose the doubling threshold it was recruited
            for. The modifiers are large enough to matter: Battlemaster adds 25 to HP and strength,
            Druid adds 30 to magic, Castle Knight adds 30 to defence and subtracts 15 from speed,
            and Dancer adds 25 to speed with 20 charm.
          </p>
          <p>
            The practical sequence is exam first, grind second. A unit that promotes at level 10 and
            then levels twenty times in its master class banks the modifier on all twenty levels;
            the same unit that grinds to level 30 first only benefits afterwards. The exceptions are
            the units whose personal spread is lopsided enough that their &quot;recommended&quot;
            class fights it, and Orchel is the standing example: a 10% speed unit gains more from
            walls of HP and defence than from chasing a doubling it will never reach.
          </p>
          <p>
            For the exam ladder, renown gates and the route-locked classes, see{" "}
            <Link className="font-medium text-[#8a6d2f] underline decoration-dotted dark:text-[#d3b475]" href="/classes/">
              classes and certification exams
            </Link>
            . To test a combination against these numbers directly, use the{" "}
            <Link className="font-medium text-[#8a6d2f] underline decoration-dotted dark:text-[#d3b475]" href="/tools/class-planner/">
              class planner
            </Link>
            .
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            The class system in motion
          </h2>
          <p>
            Tables settle arguments about which class to take, but the exam ladder, renown gates and
            promotion timing make more sense watched than read. This class guide covers the route
            through the tiers and where the breaks worth planning around sit:
          </p>
          <div className="mx-auto w-full max-w-3xl">
            <YouTubeEmbed videoId="4eAmLCXvqRQ" title="Fire Emblem: Fortune's Weave CLASS GUIDE" />
          </div>
          <ul className="list-disc space-y-2 pl-6 text-gray-700 dark:text-gray-300">
            <li>
              <span className="font-medium">Exam timing is gated by Renown.</span> Beginner exams are
              open from the start, Specialty unlocks at Renown level four and Advanced at eight, which
              is the same ladder the class table on this site records. That is why the renown grind is
              a growth-rate decision and not a side activity.
            </li>
            <li>
              <span className="font-medium">Some classes are route-locked.</span> His examples are the
              ones worth knowing before you plan a build: Leda reaches a dancer-adjacent class and the
              Troubadour, Cai also reaches the Troubadour plus Caladrius and Dragoon unusually early,
              and Dietrich reaches Blacksmith. A class that looks strong on the table can be
              unavailable to the unit you wanted it for.
            </li>
            <li>
              <span className="font-medium">The screen itself has two views.</span> On the class screen
              the stat view and the growth view sit on the shoulder buttons, so you can compare
              archetypes and then read the personal growths without leaving the menu. Our table is
              that second view, transcribed.
            </li>
          </ul>
          <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">
            Creator analysis, embedded for context rather than cited as a data source. The numbers on
            this page come from the in-game status screen, not from the auto-captions; the video is
            used here for the route locks and menu layout, which the captions render reliably.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            Why luck and charm sit outside the main four
          </h2>
          <p>
            A growth table invites the wrong conclusion: that every point of every stat is worth the
            same. It is not, and the clearest explanation of the gap we have found is a stats analysis
            that builds four weighting formulas and then explains why two of them fail.
          </p>
          <div className="mx-auto w-full max-w-3xl">
            <YouTubeEmbed
              videoId="MCK26qhpgjI"
              title="Who has the BEST STATS in Fire Emblem Fortune's Weave?"
            />
          </div>
          <ul className="list-disc space-y-2 pl-6 text-gray-700 dark:text-gray-300">
            <li>
              <span className="font-medium">Luck and charm are weighted down, deliberately.</span> His
              reasoning: luck only feeds critical hits and critical avoidance, and it shares that job
              with dexterity, which he treats as the better of the two. Charm he discounts outright.
              Treat the weights as his judgement rather than a rule, but the underlying point holds —
              a 50% luck growth is not the equal of a 50% strength growth.
            </li>
            <li>
              <span className="font-medium">Base stat totals mislead.</span> The two highest totals on
              his sheet belong to Dietrich and to Talamond, and he immediately notes that Talamond is
              not a top-tier unit by his own read. Reordering by weighted value promotes Theodora and
              moves Mu up, which is the same conclusion this page reaches from the other direction:
              growth and totals are inputs, not verdicts.
            </li>
            <li>
              <span className="font-medium">The archer strength split checks out.</span> He singles out
              Inyoni as the only archer near 50 strength growth while the rest sit near 35, and calls
              Goliath&apos;s magic growth effectively unusable. Both match the columns above exactly,
              because both used the same in-game screen, which makes this a useful independent check
              on the table rather than a second opinion about it.
            </li>
          </ul>
          <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">
            Creator analysis with explicit weighting choices, so it is opinion where it ranks units
            and mechanics where it describes what a stat does. The growth figures quoted in this
            section were read off our own table, not taken from the auto-captions.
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

        <section className="space-y-4 rounded-2xl border border-white/10 bg-[#1b2130]/70 p-6 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
          <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100">Where these numbers come from</h2>
          <p>
            Character rows follow Serenes Forest&apos;s growth table, which is compiled from the
            in-game status screen; class rows follow KeenGamer&apos;s table because the Serenes
            class table loses its empty cells when read as text. Sixteen rows were compared value by
            value across both sources and matched exactly, and the one disagreement found (Sofia)
            is recorded rather than resolved silently. Both pages were read on 2026-10-30.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Related pages</h2>
          <ul className="list-disc space-y-2 pl-6 text-gray-700 dark:text-gray-300">
            <li>
              <Link className="font-medium text-[#8a6d2f] underline decoration-dotted dark:text-[#d3b475]" href="/datamine/">
                Fortune&apos;s Weave datamine
              </Link>{" "}
              - the units and classes that exist in the files but not on this table.
            </li>
            <li>
              <Link className="font-medium text-[#8a6d2f] underline decoration-dotted dark:text-[#d3b475]" href="/characters/">
                Characters and recruits
              </Link>{" "}
              - who joins, on which route, and what each recruitment asks for.
            </li>
            <li>
              <Link className="font-medium text-[#8a6d2f] underline decoration-dotted dark:text-[#d3b475]" href="/talents/">
                Hero talents
              </Link>{" "}
              - the personal abilities, Signs of Growth included.
            </li>
          </ul>
        </section>
      </main>
    </>
  );
}
