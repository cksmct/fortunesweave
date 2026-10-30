import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import NativeBannerAd from "@/components/NativeBannerAd";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbSchema, generateFAQSchema, generateSEOMetadata } from "@/lib/seo";

const ROSTER_NAMES = [
  { name: "Chiara", roster: true, costume: false, support: false },
  { name: "Churness", roster: true, costume: false, support: false },
  { name: "Credna", roster: true, costume: true, support: true },
  { name: "Cleobulus", roster: true, costume: true, support: true },
  { name: "Gladius", roster: true, costume: true, support: true },
  { name: "Jurah", roster: true, costume: false, support: false },
  { name: "Kalla", roster: true, costume: true, support: true },
  { name: "Myson", roster: true, costume: true, support: true },
  { name: "Nomved", roster: true, costume: false, support: false },
  { name: "Smyrnos", roster: true, costume: false, support: false },
  { name: "Suarez", roster: true, costume: false, support: false },
  { name: "Mars", roster: false, costume: true, support: true },
  { name: "Anna", roster: false, costume: false, support: true },
];

const FAQS = [
  {
    question: "Is the Fortune's Weave datamine official?",
    answer:
      "No. It is community work published on 26 October 2026 by the dataminer Aveyn_Knight and summarised on the GamingLeaksAndRumours subreddit, which labelled the pass preliminary. Nintendo and Intelligent Systems have not commented on any of it, so everything on this page is reported data-mined content rather than announced content.",
  },
  {
    question: "Do the datamined names mean those characters are coming as DLC?",
    answer:
      "Not on their own. A name sitting in the roster table means the build references it, which is equally consistent with a cut unit, a placeholder or a unit that ships in a later Expansion Pass wave. The five names that also appear in both costume and support data are the strongest candidates, and the game's three announced waves are documented separately on the Expansion Pass page.",
  },
  {
    question: "What does the Diadem of Sagacity do?",
    answer:
      "The item exists in the files with the Crest of Macuil attached, which is the same crest the Verdant Wind route of Three Houses ties to Macuil. Its effect is not written anywhere readable, so treat the item as an unused entry with a Fodlan connection rather than an announced reward.",
  },
  {
    question: "Is there a Maddening difficulty in Fortune's Weave?",
    answer:
      "The shipped game offers Normal and Hard, each with Casual or Classic, and Hard Classic is the top of that ladder. The files contain a user-interface screen for clearing on Maddening, which suggests a harder setting was planned or is held for later. Nothing in game currently exposes it.",
  },
  {
    question: "Can I use this page to unlock anything early?",
    answer:
      "No, and that is deliberate. This page summarises published reporting about what exists inside the build. Save editing, dumping a Switch 2 title and installing modified files are outside what this site documents, and the reported method depended on a jailbroken console.",
  },
];

export const metadata: Metadata = generateSEOMetadata({
  title: "Datamine Findings",
  description:
    "What the 26 October 2026 Fortune's Weave datamine found: 11 unused roster names, DLC lord obelisks, a Maddening clear screen and a Macuil diadem.",
  path: "/datamine/",
});

export default function DataminePage() {
  const breadcrumb = buildBreadcrumbSchema([
    { name: "Home", item: "/" },
    { name: "Datamine Findings", item: "/datamine/" },
  ]);

  return (
    <>
      <JsonLd data={[breadcrumb, generateFAQSchema(FAQS)]} />
      <PageHeader
        title="Fortune's Weave Datamine: What the Files Contain"
        description="On 26 October 2026 a community datamine of the Switch 2 build surfaced unused roster names, DLC lord assets and a Maddening difficulty screen. Here is what was reported, dated, with the strength of each claim."
        path="/datamine/"
      />
      <main className="container-site space-y-12 pb-16">
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            What happened, and when
          </h2>
          <p>
            On <strong>26 October 2026</strong> the dataminer known as{" "}
            <strong>Aveyn_Knight</strong> posted a first pass over the
            <em> Fire Emblem: Fortune&apos;s Weave</em> build, and the findings were summarised the
            same day on the GamingLeaksAndRumours subreddit before being written up by Nintendo
            Everything, ComicBook, TwistedVoxel and Output Lag. The pass was only possible after
            reported methods for extracting data from Switch 2 titles appeared, which is why a game
            released on 17 September 2026 only started yielding file-level detail in late October.
          </p>
          <p>
            Three things are worth stating before any of the detail. The datamine is community
            work, not an announcement. The Reddit summary was labelled preliminary, so later passes
            have added to it. And Nintendo has said nothing about any of it, which means every entry
            below is reported content found inside the build rather than a confirmed feature, a
            confirmed date or a confirmed roster.
          </p>
        </section>

        <NativeBannerAd />

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            The findings at a glance
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="border-b border-gray-300 text-left dark:border-gray-700">
                  <th className="py-2 pr-4">Finding</th>
                  <th className="py-2 pr-4">What the files show</th>
                  <th className="py-2">Confidence</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-200 align-top dark:border-gray-800">
                  <td className="py-3 pr-4 font-medium text-gray-900 dark:text-gray-100">
                    Unused roster names
                  </td>
                  <td className="py-3 pr-4">
                    Eleven names in the roster table that no released content uses
                  </td>
                  <td className="py-3">Reported, not announced</td>
                </tr>
                <tr className="border-b border-gray-200 align-top dark:border-gray-800">
                  <td className="py-3 pr-4 font-medium text-gray-900 dark:text-gray-100">
                    Costume data
                  </td>
                  <td className="py-3 pr-4">Six of those names, plus Mars, carry costume entries</td>
                  <td className="py-3">Reported</td>
                </tr>
                <tr className="border-b border-gray-200 align-top dark:border-gray-800">
                  <td className="py-3 pr-4 font-medium text-gray-900 dark:text-gray-100">
                    Support data
                  </td>
                  <td className="py-3 pr-4">
                    Seven names carry support entries, Anna and Mars included
                  </td>
                  <td className="py-3">Reported</td>
                </tr>
                <tr className="border-b border-gray-200 align-top dark:border-gray-800">
                  <td className="py-3 pr-4 font-medium text-gray-900 dark:text-gray-100">
                    DLC lord obelisks
                  </td>
                  <td className="py-3 pr-4">
                    One obelisk per DLC lord with its own theme, plus a glowing portrait that
                    unlocks after Part 2
                  </td>
                  <td className="py-3">Reported, theme files located</td>
                </tr>
                <tr className="border-b border-gray-200 align-top dark:border-gray-800">
                  <td className="py-3 pr-4 font-medium text-gray-900 dark:text-gray-100">
                    Maddening clear screen
                  </td>
                  <td className="py-3 pr-4">A user-interface screen for finishing on Maddening</td>
                  <td className="py-3">Reported, no in-game route</td>
                </tr>
                <tr className="border-b border-gray-200 align-top dark:border-gray-800">
                  <td className="py-3 pr-4 font-medium text-gray-900 dark:text-gray-100">
                    Diadem of Sagacity
                  </td>
                  <td className="py-3 pr-4">An unused diadem carrying the Crest of Macuil</td>
                  <td className="py-3">Reported, effect unreadable</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            The eleven unused roster names
          </h2>
          <p>
            The headline number from the first pass is eleven names sitting in the roster menu that
            no shipped content reaches: <strong>Chiara, Churness, Credna, Cleobulus, Gladius,
            Jurah, Kalla, Myson, Nomved, Smyrnos and Suarez</strong>. The reporting was explicit that
            a roster entry does not imply a playable unit, and the cross-references are the reason to
            take it seriously: names that also appear in costume and support tables have far more
            supporting structure behind them than names that appear once.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="border-b border-gray-300 text-left dark:border-gray-700">
                  <th className="py-2 pr-4">Name</th>
                  <th className="py-2 pr-4">Roster table</th>
                  <th className="py-2 pr-4">Costume data</th>
                  <th className="py-2">Support data</th>
                </tr>
              </thead>
              <tbody>
                {ROSTER_NAMES.map((entry) => (
                  <tr
                    key={entry.name}
                    className="border-b border-gray-200 align-top dark:border-gray-800"
                  >
                    <td className="py-2 pr-4 font-medium text-gray-900 dark:text-gray-100">
                      {entry.name}
                    </td>
                    <td className="py-2 pr-4">{entry.roster ? "Yes" : "No"}</td>
                    <td className="py-2 pr-4">{entry.costume ? "Yes" : "No"}</td>
                    <td className="py-2">{entry.support ? "Yes" : "No"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Five names appear in all three tables: Credna, Cleobulus, Gladius, Kalla and Myson. Those
            are the ones with the deepest trail of supporting data, which is why they are the safest
            names to expect in a later Expansion Pass wave if any of this turns into shipped
            content. Chiara, Churness, Jurah, Nomved, Smyrnos and Suarez appear only in the roster
            table, a shape equally consistent with cut units or placeholders. Mars reaches costume
            and support data without a roster entry, and Anna appears in support data only, which
            fits a series regular who is referenced before she is implemented.
          </p>
          <p>
            Two of the names carry a Fodlan echo. Cleobulus and Myson are the names of
            Those Who Slither in the Dark members in <em>Three Houses</em>, and the Macuil crest below
            points the same direction. That is a pattern in the data rather than a statement of
            intent, and it is the kind of link the Expansion Pass announcement already established
            by shipping prototype versions of the Heroes&apos; Relics.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            DLC lords: obelisks, themes and a second-part portrait
          </h2>
          <p>
            The second cluster concerns the paid Expansion Pass rather than the base roster. Each DLC
            lord reportedly owns an obelisk with a theme of its own, and the obelisk theme audio files
            were located, which is the most concrete item in the whole pass because audio is harder to
            leave behind by accident than a string. Each lord also has a glowing portrait that unlocks
            after completing Part 2, and there are references pointing at that second part from each
            lord&apos;s data.
          </p>
          <p>
            The exception is Orchel, whose data shows no Part 2 content. The reporting offered three
            explanations without choosing between them: it was not finished, she was never planned to
            have a second part, or she receives something structurally different. Given that
            Fortune&apos;s Weave runs its four routes in three parts, a lord without second-part
            content is the single most interesting anomaly in the pass.
          </p>
          <p>
            What this does not do is date anything. The Expansion Pass was released on 15 October 2026
            with Wave 1 available immediately, three waves planned, and the later two waves given
            windows rather than dates. Datamined structure tells you that content exists; it tells you
            nothing about when it ships. The current wave schedule lives on the{" "}
            <Link className="font-medium text-[#8a6d2f] underline decoration-dotted dark:text-[#d3b475]" href="/expansion-pass/">
              Expansion Pass page
            </Link>
            .
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            Maddening, and the diadem tied to Macuil
          </h2>
          <p>
            The shipped difficulty ladder runs Normal and Hard, each crossed with Casual or Classic,
            so Hard Classic is the top of what the game currently offers. The files contain a clear
            screen for beating the game on <strong>Maddening</strong>, the difficulty name Three
            Houses added post-launch. No menu entry in the released build exposes it, so the honest
            description is a prepared screen with no route to it yet.
          </p>
          <p>
            The other item is a diadem named <strong>Diadem of Sagacity</strong>, carrying the{" "}
            <strong>Crest of Macuil</strong> — Macuil being the saint whose crest appears in Three
            Houses. Its description and effect did not survive extraction in readable form, which
            means the item can be reported as existing and nothing more. Our{" "}
            <Link className="font-medium text-[#8a6d2f] underline decoration-dotted dark:text-[#d3b475]" href="/crests/">
              crests and diadems
            </Link>{" "}
            page tracks the crests that are actually obtainable, and this one is not among them.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            What players expect the Maddening screen to become
          </h2>
          <p>
            An unused screen is a promise nobody has signed. The most useful thing a creator can add is
            the argument for what the mode should look like, and Mangs spends ten minutes on exactly
            that while making one claim about the live game that is worth checking yourself:
          </p>
          <div className="mx-auto w-full max-w-3xl">
            <YouTubeEmbed
              videoId="_Ey5yecZPHc"
              title="Fortune's Weave NEEDS a PROPER Maddening Mode!"
            />
          </div>
          <ul className="list-disc space-y-2 pl-6 text-gray-700 dark:text-gray-300">
            <li>
              <span className="font-medium">Three Houses is the cautionary tale, not the template.</span>{" "}
              He argues its hardest difficulty was lazy: enemy stats inflated until early maps turned
              tedious, exclusive enemy skills that punished defensive play, experience gains cut hard,
              and reinforcements converted into same-turn ambushes. Every one of those is a design
              choice a future Maddening mode here could decline.
            </li>
            <li>
              <span className="font-medium">The precedent for timing.</span> Three Houses shipped its
              hardest difficulty alongside a paid wave rather than at launch, which is the precedent
              the datamined screen fits: a finished UI waiting for a wave with a release date.
            </li>
            <li>
              <span className="font-medium">A hidden mechanic he says you can verify.</span> In most
              main-story battles, he reports, enemy critical rates are suppressed by a flat amount, so
              your own crit reads as zero regardless of equipment. If that is a leftover from testing,
              a harder mode is the obvious place to switch it back on, and the claim is checkable in
              any save by opening an enemy&apos;s stat page.
            </li>
          </ul>
          <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">
            Creator analysis, embedded for context. The transcript was read to situate the datamined
            screen; no figures were taken from it, because auto-captions mangle exactly the numbers
            this kind of argument depends on. The crit-suppression claim is his observation, not an
            official statement.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            A second source agrees the names exist
          </h2>
          <p>
            Independent corroboration comes from an unexpected direction. Serenes Forest&apos;s growth
            table already lists growth values for Jurah, Mars, Smyrnos, Credna, Kalla, Cleobulus,
            Myson and Anna under a heading the site marks as DLC with a question mark, alongside
            Aurora, who does not appear in the eleven-name list. Those values are the kind of thing a
            site only publishes when the unit exists in the build with stats attached, so two
            unrelated efforts converge on the same handful of names.
          </p>
          <p>
            That is exactly why those units are kept off our{" "}
            <Link className="font-medium text-[#8a6d2f] underline decoration-dotted dark:text-[#d3b475]" href="/growth-rates/">
              growth rate table
            </Link>
            . The 63 units on that page are the ones both published tables treat as roster units; the
            names above are parked here until Nintendo ships them.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            How much weight to put on this
          </h2>
          <p>
            A datamine is evidence about a build, not a promise about a release. The pattern in this
            one — unused names in three parallel tables, an obelisk per lord with theme audio, a
            finished difficulty screen — is the pattern of content that was built and held rather than
            content that was abandoned early. It is also completely consistent with a game whose
            Expansion Pass has two waves still to ship.
          </p>
          <p>
            What it cannot support is a date, a price or a roster. Anyone quoting a Wave 2 character
            list off this pass is extrapolating from table entries; the reporting itself declined to
            do that, and so does this page.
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
          <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100">Sources and method</h2>
          <p>
            Reported by Nintendo Everything on 26 October 2026, with the same findings carried by
            ComicBook, TwistedVoxel, Output Lag and Nintendo News Hub, all crediting Aveyn_Knight and
            the GamingLeaksAndRumours summary. Growth values for the unconfirmed names were read from
            Serenes Forest&apos;s DLC-marked table on 2026-10-30. This page summarises that reporting
            and links the parts that are already confirmed elsewhere on the site; it does not
            document extraction methods.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Related pages</h2>
          <ul className="list-disc space-y-2 pl-6 text-gray-700 dark:text-gray-300">
            <li>
              <Link className="font-medium text-[#8a6d2f] underline decoration-dotted dark:text-[#d3b475]" href="/expansion-pass/">
                Expansion Pass
              </Link>{" "}
              - the confirmed waves, and what each one has actually shipped.
            </li>
            <li>
              <Link className="font-medium text-[#8a6d2f] underline decoration-dotted dark:text-[#d3b475]" href="/updates/">
                Patch notes and updates
              </Link>{" "}
              - the release-side record, as opposed to the file-side one.
            </li>
            <li>
              <Link className="font-medium text-[#8a6d2f] underline decoration-dotted dark:text-[#d3b475]" href="/manga/">
                The official manga
              </Link>{" "}
              - the other Fortune&apos;s Weave product that is not the game.
            </li>
          </ul>
        </section>
      </main>
    </>
  );
}
