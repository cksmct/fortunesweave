import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import NativeBannerAd from "@/components/NativeBannerAd";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbSchema, generateFAQSchema, generateSEOMetadata } from "@/lib/seo";

const CHAPTERS = [
  {
    chapter: "Chapter 0 - Prologue: The Heroic Games of the City of the Gods",
    where: "Saikyou Jump, October 2026 issue",
    date: "4 September 2026",
    note: "Published two weeks before the game launched. Free to read on Jump+. An official English version appeared through the Nintendo Today! app.",
  },
  {
    chapter: "Chapter 1",
    where: "Jump+",
    date: "2 October 2026",
    note: "Released free on Jump+ alongside the magazine run. English release for this chapter has not been confirmed.",
  },
];

const FAQS = [
  {
    question: "Is there an official Fire Emblem: Fortune's Weave manga?",
    answer:
      "Yes. Intelligent Systems announced a manga adaptation right after the Fortune's Weave Direct in early August 2026, and it has been running since. It is an official licence, not a fan doujin, which separates it from the fan fiction that also shows up in searches for this game.",
  },
  {
    question: "Who writes and draws the Fortune's Weave manga?",
    answer:
      "Kyou Kazuro, who also handled the Fire Emblem Engage adaptation that ran from February 2023 to June 2026. The Engage run is the useful precedent: it serialised for roughly three years, which is a realistic expectation for how long this one could run.",
  },
  {
    question: "Where can you read it in English?",
    answer:
      "The prologue has an official English version delivered through the Nintendo Today! app, and the Japanese original is free on Shueisha's Jump+ service. English for chapter one and later has not been confirmed, and the Japanese pages themselves state that the manga is Japanese-language only, so the chapters after the prologue currently require reading Japanese.",
  },
  {
    question: "Does the manga retell the game's story?",
    answer:
      "The prologue is described as an introduction to the story rather than a panel-for-panel retelling, and no source has confirmed how closely later chapters follow the game's four routes. Treat it as a companion telling of the same events until a chapter list or an author note says otherwise.",
  },
  {
    question: "Is the manga required reading before playing?",
    answer:
      "No. The game shipped with its own complete story on 17 September 2026, and the manga began as a lead-in published two weeks earlier. Nothing in the game's routes depends on having read it.",
  },
];

export const metadata: Metadata = generateSEOMetadata({
  title: "Official Manga Guide",
  description:
    "The official Fire Emblem: Fortune's Weave manga by Kyou Kazuro: Saikyou Jump chapters, Jump+ release dates, and where the English version stands.",
  path: "/manga/",
});

export default function MangaPage() {
  const breadcrumb = buildBreadcrumbSchema([
    { name: "Home", item: "/" },
    { name: "Manga", item: "/manga/" },
  ]);

  return (
    <>
      <JsonLd data={[breadcrumb, generateFAQSchema(FAQS)]} />
      <PageHeader
        title="The Official Fortune's Weave Manga"
        description="A licensed adaptation by the artist behind the Engage manga, serialised monthly in Saikyou Jump and free to read on Jump+. Here are the chapters, the dates and where the English release stands."
        path="/manga/"
      />
      <main className="container-site space-y-12 pb-16">
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            What the manga is
          </h2>
          <p>
            <em>Fire Emblem: Fortune&apos;s Weave</em> has an official manga adaptation, announced by
            Intelligent Systems in early August 2026 immediately after the dedicated Fortune&apos;s
            Weave Direct. It is drawn by <strong>Kyou Kazuro</strong>, the artist who previously
            adapted <em>Fire Emblem Engage</em> from February 2023 to June 2026, which makes this his
            second Fire Emblem serialisation and the reason the art style looks familiar if you read
            the Engage run.
          </p>
          <p>
            Serialisation is in <strong>Saikyou Jump</strong>, a monthly Shueisha magazine, with the
            same chapters posted free on <strong>Jump+</strong> (shonenjumpplus.com and the Jump+
            app). That dual release matters practically: the magazine carries the print chapter, and
            Jump+ is where most readers outside Japan will actually read it.
          </p>
          <p>
            Timing-wise the manga started <strong>before</strong> the game. The prologue ran in the
            October 2026 issue of Saikyou Jump, on sale 4 September 2026, two weeks ahead of the
            17 September release. That is a lead-in schedule rather than a post-launch tie-in, and it
            explains why the first chapter reads like scene setting.
          </p>
        </section>

        <NativeBannerAd />

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            Chapters released so far
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="border-b border-gray-300 text-left dark:border-gray-700">
                  <th className="py-2 pr-4">Chapter</th>
                  <th className="py-2 pr-4">Published in</th>
                  <th className="py-2 pr-4">Date</th>
                  <th className="py-2">Notes</th>
                </tr>
              </thead>
              <tbody>
                {CHAPTERS.map((entry) => (
                  <tr
                    key={entry.chapter}
                    className="border-b border-gray-200 align-top dark:border-gray-800"
                  >
                    <td className="py-3 pr-4 font-medium text-gray-900 dark:text-gray-100">
                      {entry.chapter}
                    </td>
                    <td className="py-3 pr-4">{entry.where}</td>
                    <td className="py-3 pr-4">{entry.date}</td>
                    <td className="py-3 text-gray-700 dark:text-gray-300">{entry.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Saikyou Jump is a monthly, so the magazine cadence is one chapter a month; the prologue
            and chapter one arrived four weeks apart, which fits that schedule. The chapter list here
            tracks what has actually been published, so it grows one row at a time rather than
            predicting an arc structure.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            Reading it in English
          </h2>
          <p>
            The prologue has an official English version, delivered through the{" "}
            <strong>Nintendo Today!</strong> app rather than through Jump+. That is the only confirmed
            localisation channel so far: whether chapter one and beyond receive the same treatment has
            not been announced, and the Japanese pages state plainly that the manga itself is
            Japanese-language only.
          </p>
          <p>
            So the current situation is a split one. The prologue is readable in English for free
            through Nintendo&apos;s own app, the Japanese chapters are readable for free on Jump+, and
            the middle ground — English for everything after the prologue — is a gap that may close
            later. Sites offering scanned translations are not carrying a licence, and they are the
            first result for a lot of manga searches, which is worth knowing before clicking.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            How it relates to the game
          </h2>
          <p>
            The prologue is billed as an introduction to the story, and the Heroic Games of the title
            are the same competition the four Flame Lords contest in the game. What has not been
            confirmed is fidelity: nothing published so far says whether the manga will follow one
            route, weave all four, or take its own line through the same war. The Engage adaptation is
            the closest precedent, and it followed the game closely enough to be read as a retelling
            with added scenes.
          </p>
          <p>
            Practically, that makes the manga a companion rather than a prerequisite. If you are
            deciding whether to read it first, the prologue costs nothing and sets up the city and the
            competition; if you are already past the opening chapters of the game, it mostly adds
            characterisation the battle maps have no room for. The game&apos;s own chapter structure
            is on the{" "}
            <Link className="font-medium text-[#8a6d2f] underline decoration-dotted dark:text-[#d3b475]" href="/walkthrough/">
              walkthrough
            </Link>
            , and the cast is on the{" "}
            <Link className="font-medium text-[#8a6d2f] underline decoration-dotted dark:text-[#d3b475]" href="/characters/">
              characters page
            </Link>
            .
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
            Announcement, artist, magazine, chapter dates and the localisation situation come from
            Perfectly Nintendo&apos;s coverage updated on 2 October 2026, which is also the source for
            the prologue&apos;s full title and the Nintendo Today! detail. Chapter rows are only added
            once a chapter has actually been published, and the page was last read against that source
            on 2026-10-30.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Related pages</h2>
          <ul className="list-disc space-y-2 pl-6 text-gray-700 dark:text-gray-300">
            <li>
              <Link className="font-medium text-[#8a6d2f] underline decoration-dotted dark:text-[#d3b475]" href="/datamine/">
                Datamine findings
              </Link>{" "}
              - what is in the game&apos;s files, kept separate from what is officially published.
            </li>
            <li>
              <Link className="font-medium text-[#8a6d2f] underline decoration-dotted dark:text-[#d3b475]" href="/review/">
                Reviews and impressions
              </Link>{" "}
              - how the game itself was received.
            </li>
            <li>
              <Link className="font-medium text-[#8a6d2f] underline decoration-dotted dark:text-[#d3b475]" href="/updates/">
                Patch notes and updates
              </Link>{" "}
              - the release-side record for the game.
            </li>
          </ul>
        </section>
      </main>
    </>
  );
}
