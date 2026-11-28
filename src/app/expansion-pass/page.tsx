import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import NativeBannerAd from "@/components/NativeBannerAd";
import { JsonLd } from "@/components/JsonLd";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import {
  buildBreadcrumbSchema,
  generateFAQSchema,
  generateSEOMetadata,
} from "@/lib/seo";

const FAQS = [
  {
    question: "Is the Fire Emblem: Fortune's Weave Expansion Pass out?",
    answer:
      "Yes. Nintendo released the Fire Emblem: Fortune's Weave Expansion Pass on October 15, 2026, together with an announcement trailer. This site verified the release through Nintendo's official channels rather than relying on leaks or speculation.",
  },
  {
    question: "Is the Expansion Pass free?",
    answer:
      "No. It is paid add-on content. The base game's eShop listing references in-game purchases, which is the standard signal that the Expansion Pass is sold separately from the main game.",
  },
  {
    question:       "What does the Expansion Pass actually add?",
    answer:
      "Per Nintendo's announcement trailer, the pass releases in three waves; Wave 1 (available now, October 15, 2026) adds prototype weapons based on the hero relics from Fire Emblem: Three Houses (one per main hero) and new appearance-changing outfits, plus the Dagda deities as new units and story following the four rivals in the Heroic Games. Later waves add more units and story. Full, current details are on Nintendo's official store page.",
  },
  {
    question: "Where do I buy the Expansion Pass?",
    answer:
      "Through the official Nintendo eShop listing for Fire Emblem: Fortune's Weave. Buy it only from Nintendo's official store to avoid third-party key resellers.",
  },
  {
    question: "Does the Dagdan Collection include the Expansion Pass?",
    answer:
      "No. Nintendo's official store page lists the Dagdan Collection as a physical special edition containing a steelbook case, character art cards, a map of Dagda and an artbook. The Expansion Pass is sold separately in the eShop as a paid DLC bundle. Buying the collector's edition does not add the pass to your account.",
  },
];

export const metadata: Metadata = generateSEOMetadata({
  title: "Expansion Pass",
  description:
    "Fire Emblem: Fortune's Weave Expansion Pass: three waves from Oct 15, 2026. Wave 1 weapons & outfits; Dagda units & story to come.",
  path: "/expansion-pass/",
});

export default function ExpansionPassPage() {
  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", item: "/" },
            { name: "Expansion Pass", item: "/expansion-pass/" },
          ]),
          generateFAQSchema(FAQS),
        ]}
      />
      <PageHeader
        title="Fire Emblem: Fortune's Weave — Expansion Pass"
        description="The game's first post-launch add-on, released October 15, 2026. Verified facts and official sources below."
      />
      <main className="container-site space-y-12 pb-16">
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            What the Expansion Pass is
          </h2>
          <p>
            The <strong>Fire Emblem: Fortune&apos;s Weave Expansion Pass</strong>{" "}
            is the first post-launch
            add-on content for the game. Nintendo announced and released it on{" "}
            <strong>October 15, 2026</strong>, accompanied by an official
            announcement trailer. For a title that launched September 17, 2026,
            this is the earliest major paid extension of the experience.
          </p>
          <p>
            If you searched for "Fire Emblem Fortune's Weave DLC" or
            "Fortune's Weave DLC", that is this Expansion Pass — on this
            title, DLC and the Expansion Pass are the same paid add-on.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            Release and verification
          </h2>
          <p>
            The release was confirmed through Nintendo&apos;s official channels.
            We cite the official announcement rather than community leaks: the
            Expansion Pass went on sale October 15, 2026, and a new trailer was
            published the same day. Our policy is to summarize only what is
            verifiable and to link to Nintendo for anything still in flux.
          </p>
          <ul className="list-disc space-y-2 pl-6 text-gray-700 dark:text-gray-300">
            <li>
              <span className="font-medium">Official name:</span> Fire Emblem:
              Fortune&apos;s Weave Expansion Pass.
            </li>
            <li>
              <span className="font-medium">Release date:</span> October 15,
              2026.
            </li>
            <li>
              <span className="font-medium">Type:</span> Paid add-on content
              (the base game&apos;s eShop listing references in-game purchases).
            </li>
            <li>
              <span className="font-medium">Where to buy:</span> the official
              Nintendo eShop listing for the game.
            </li>
          </ul>
        </section>

        {/* Official announcement trailer */}
        <section className="space-y-6 rounded-2xl border border-white/10 bg-[#1b2130]/70 p-6 shadow-xl backdrop-blur-sm sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#d3b475] uppercase">
                <span className="h-2 w-2 rounded-full bg-[#d3b475] animate-pulse" />
                Official trailer &middot; Nintendo of America
              </span>
              <h2 className="mt-1 text-xl font-bold text-white sm:text-2xl">
                Expansion Pass — Announcement Trailer
              </h2>
            </div>
          </div>
          <div className="mx-auto max-w-3xl overflow-hidden rounded-xl">
            <YouTubeEmbed
              videoId="9tDRjYdGrGs"
              title="Fire Emblem: Fortune's Weave Expansion Pass – Announcement Trailer | Nintendo Switch 2"
            />
          </div>
          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            The official announcement trailer published by Nintendo of America on
            release day. This is the primary, verified source for the
            Expansion Pass; everything else on this page defers to it.
          </p>
        </section>

        {/* Confirmed contents — taken verbatim from Nintendo's official announcement trailer */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            What the Expansion Pass includes (confirmed)
          </h2>
          <p>
            Nintendo laid out the pass&apos;s shape in the announcement trailer. It
            ships in <strong>three waves</strong>, and <strong>Wave 1 is
            available now</strong> (launched October 15, 2026). Confirmed contents
            so far:
          </p>
          <ul className="list-disc space-y-2 pl-6 text-gray-700 dark:text-gray-300">
            <li>
              <span className="font-medium">
                Wave 1 — new weapons &amp; outfits:
              </span>{" "}
              prototype weapons modeled after the hero relics from{" "}
              <em>Fire Emblem: Three Houses</em> — one weapon for each of the
              four main heroes — plus a new appearance-changing outfit for each
              hero (allies can wear the new attire too).
            </li>
            <li>
              <span className="font-medium">Wave 2 — new units:</span> the gods who
              once ruled Dagda join the army (see our{" "}
              <a
                href="/deities/"
                className="text-[#d3b475] hover:underline"
              >
                Deities of Dagda
              </a>{" "}
              coverage).
            </li>
            <li>
              <span className="font-medium">Wave 3 — new story:</span> additional
              content following the four rivals contending for victory in the Heroic
              Games.
            </li>
            <li>
              <span className="font-medium">Availability:</span> sold on the
              Nintendo eShop as paid DLC.
            </li>
          </ul>
          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            These points are taken directly from Nintendo&apos;s official
            announcement trailer, not from community speculation. Later waves add
            more — see below for what is still to come.
          </p>
        </section>

        {/* How to get the Wave 1 DLC weapons — sourced from Polygon's how-to (Oct 16, 2026) */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            How to get the Wave 1 DLC weapons
          </h2>
          <p>
            Wave 1&apos;s headline addition is four{" "}
            <strong>prototype weapons</strong> modeled after the Hero&apos;s
            Relics from <em>Fire Emblem: Three Houses</em> — one for each of the
            four Flame Lords. They are delivered through short in-game
            subquests, not automatically. The steps below come from Polygon&apos;s
            verified walkthrough; treat anything about later waves as still
            to-be-confirmed by Nintendo.
          </p>
          <ol className="list-decimal space-y-2 pl-6 text-gray-700 dark:text-gray-300">
            <li>
              <span className="font-medium">Buy and download the pass.</span> A
              game notification mentions a new subquest, but does not say where
              or when.
            </li>
            <li>
              <span className="font-medium">Check the Dagsion bulletin board.</span>{" "}
              The subquest appears there once the board is unlocked (roughly
              Chapter 4, though the exact point varies by character — e.g. Cai
              reaches it sooner than Dietrich). A gold-orange parchment icon
              marks new tasks.
            </li>
            <li>
              <span className="font-medium">Accept and meet the contact.</span>{" "}
              After taking the subquest, find the shady figure in the
              city&apos;s streets, northeast of the market stalls and near where
              the <a
                href="/sidequests/"
                className="text-[#d3b475] hover:underline"
              >
                Monster in the Night
              </a>{" "}
              beast was found. Talk to them to receive that Flame Lord&apos;s
              weapon.
            </li>
            <li>
              <span className="font-medium">Repeat for all four Flame Lords.</span>{" "}
              Each lord (Dietrich, Leda, Theodora, Cai) has their own subquest,
              so you must run all four to collect every weapon.
            </li>
            <li>
              <span className="font-medium">If you already cleared Part 1:</span>{" "}
              replay that Flame Lord&apos;s Chapter 12 to grab the Prototype
              weapon, then finish the chapter so the change carries into Parts 2
              and 3.
            </li>
          </ol>
          <div className="mt-2 space-y-3 text-sm leading-relaxed text-gray-700 dark:text-gray-300">
            <p>
              <span className="font-medium">The four weapons:</span> Prototype I
              (Sword, Dietrich), Prototype V (Axe, Leda), Prototype XI (Bow,
              Theodora), Prototype VII (Spear, Cai). Any character can equip
              them, not only the matching Flame Lord.
            </p>
            <p>
              <span className="font-medium">Durability and upgrades:</span> the
              prototypes have a much lower durability rating than standard
              weapons, so they break after fewer combat-art uses and must be
              repaired at a blacksmith (see our{" "}
              <a href="/weapons/" className="text-[#d3b475] hover:underline">
                weapons
              </a>{" "}
              coverage). All four can be upgraded to +2, which raises both
              durability and strength; a fully upgraded Prototype beats a
              similarly upgraded iron weapon.
            </p>
            <p className="text-zinc-600 dark:text-zinc-400">
              Reported price: $34.99 standalone (KeenGamer, Oct 2026); the
              bundle with the base game is listed around $104.99. Always confirm
              the current price on Nintendo&apos;s official eShop, since regional
              pricing varies.
            </p>
          </div>
        </section>

        {/* Community analysis — embed-only, claims not restated as fact */}
        <section className="space-y-6 rounded-2xl border border-white/10 bg-[#1b2130]/70 p-6 shadow-xl backdrop-blur-sm sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#d3b475] uppercase">
                <span className="h-2 w-2 rounded-full bg-[#d3b475] animate-pulse" />
                Community breakdown &middot; creator analysis
              </span>
              <h2 className="mt-1 text-xl font-bold text-white sm:text-2xl">
                What the trailer hints at
              </h2>
            </div>
          </div>
          <div className="mx-auto max-w-3xl overflow-hidden rounded-xl">
            <YouTubeEmbed
              videoId="DFAdYm51dMc"
              title="Analysis & Theories for the Fortune's Weave Expansion Pass Trailer!"
            />
          </div>
          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            Nagapedia&apos;s breakdown of the announcement trailer. This is the
            creator&apos;s interpretation and speculation, not official
            information — included so you can follow the community discussion,
            not as confirmation of specific contents.
          </p>
        </section>

        {/* Community breakdown — transcribed from English subtitles; creator analysis, not official */}
        <section className="space-y-6 rounded-2xl border border-white/10 bg-[#1b2130]/70 p-6 shadow-xl backdrop-blur-sm sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#d3b475] uppercase">
                <span className="h-2 w-2 rounded-full bg-[#d3b475] animate-pulse" />
                Community breakdown &middot; transcribed analysis
              </span>
              <h2 className="mt-1 text-xl font-bold text-white sm:text-2xl">
                Lucky Crit&apos;s wave-by-wave read
              </h2>
            </div>
          </div>
          <div className="mx-auto max-w-3xl overflow-hidden rounded-xl">
            <YouTubeEmbed
              videoId="m2pyQkxonyU"
              title="They Just Shadow Dropped the Fortune's Weave DLC! Let's Discuss."
            />
          </div>
          <div className="space-y-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
            <p className="text-zinc-600 dark:text-zinc-400">
              The following is a summary of Lucky Crit&apos;s breakdown of the
              announcement trailer.{" "}
              <strong>
                It is the creator&apos;s analysis and interpretation, not official
                Nintendo information
              </strong>{" "}
              — included to help you follow the community discussion.
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                He frames the pass as a large post-launch addition (his own
                estimate: on the order of another ~100 hours of content).
              </li>
              <li>
                He notes the US price is around <strong>$35</strong> (his figure;
                higher than the Three Houses DLC, which he attributes to
                inflation). Treat this as a creator claim, not a confirmed
                Nintendo price.
              </li>
              <li>
                His read of the waves: Wave 1 (out now) is weapons + outfits; he
                expects Wave 2 around the holiday season (roughly a month later)
                to bring the first story content and the Dagda deities as
                playable units; Wave 3 to add story for the four sub-lords.
              </li>
              <li>
                He highlights the relic-prototype weapons as E-rank, forgeable,
                and usable by anyone in your army, with some (e.g., a
                Failnaught-prototype bow) gaining extended range later in the
                game.
              </li>
            </ul>
          </div>
        </section>

        {/* Post-launch community reactions & hands-on — transcribed from English subtitles; creator analysis, not official Nintendo info */}
        <section className="space-y-6 rounded-2xl border border-white/10 bg-[#1b2130]/70 p-6 shadow-xl backdrop-blur-sm sm:p-8">
          <div className="border-b border-white/10 pb-4">
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#d3b475] uppercase">
              <span className="h-2 w-2 rounded-full bg-[#d3b475]" />
              Post-launch &middot; community reactions
            </span>
            <h2 className="mt-1 text-xl font-bold text-white sm:text-2xl">
              What creators are saying about the Expansion Pass
            </h2>
          </div>

          <div className="space-y-3">
            <div className="mx-auto max-w-3xl overflow-hidden rounded-xl">
              <YouTubeEmbed videoId="1wfetfUZUPM" title="MASSIVE Fortune's Weave DLC Is Coming!" />
            </div>
            <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              Mangs walks through each of the three waves (spoiler-free).{" "}
              <strong>Creator analysis, not official Nintendo info.</strong>
            </p>
            <ul className="list-disc space-y-2 pl-6 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
              <li>Wave 1 (out now) adds four prototype weapons modeled after the Three Houses Heroes' Relics; he notes they start with low durability and no linked combat arts, reading them as endgame power-ups.</li>
              <li>Wave 2 (2026 holiday) brings new outfits and three Dagda gods as playable units; he speculates this wave could also surprise-drop a harder difficulty mode as Three Houses' DLC did — unconfirmed.</li>
              <li>Wave 3 (2027) adds four new stories for the rival characters; he floats a theory that some were cut from the base game, which is speculation, not confirmed.</li>
            </ul>
          </div>

          <div className="space-y-3">
            <div className="mx-auto max-w-3xl overflow-hidden rounded-xl">
              <YouTubeEmbed videoId="LFuW81irPTM" title="Fire Emblem: Fortune's Weave – NEW DLC EXPANSION PACK!" />
            </div>
            <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              Jay Dunna breaks down the announcement.{" "}
              <strong>Creator analysis, not official Nintendo info.</strong>
            </p>
            <ul className="list-disc space-y-2 pl-6 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
              <li>Confirms the three-wave shape: four prototype weapons available today with the pass, outfits plus new playable allies in the holiday wave, and 2027 story content with new classes.</li>
              <li>Highlights that the four rival characters become playable in Wave 3, and hopes for new advanced classes (for example Dark Flier, Trickster, Pegasus Rider).</li>
            </ul>
          </div>

          <div className="space-y-3">
            <div className="mx-auto max-w-3xl overflow-hidden rounded-xl">
              <YouTubeEmbed videoId="M-aqpb0mmdU" title="I REACTED TO: Fire Emblem: Fortune's Weave DLC Expansion Pass Trailer" />
            </div>
            <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              Faerghast's live reaction to the trailer dropping mid-stream.{" "}
              <strong>Creator reaction, not official Nintendo info.</strong> He echoes the three-wave plan: Wave 1 today, holiday-season Wave 2, and 2027 story content.
            </p>
          </div>

          <div className="space-y-3">
            <div className="mx-auto max-w-3xl overflow-hidden rounded-xl">
              <YouTubeEmbed videoId="Tcs4nQPDbxo" title="Fire Emblem: Fortune's Weave Expansion Pass – Available now (Nintendo Switch 2)" />
            </div>
            <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              Nintendo UK's regional "available now" spot, restating the three-part breakdown (four relic-prototype weapons today; outfits plus three Dagda gods as playable units in the holiday wave; four-warrior story content in 2027).
            </p>
          </div>

          <div className="space-y-3">
            <div className="mx-auto max-w-3xl overflow-hidden rounded-xl">
              <YouTubeEmbed videoId="_GFFnagT3SU" title="NEW Fodlan Weapons DLC - Fire Emblem Fortune's Weave" />
            </div>
            <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              Faz Faz showcases the new DLC weapons (embedded without a transcript; no verified English subtitles were available).
            </p>
          </div>

          <div className="space-y-3">
            <div className="mx-auto max-w-3xl overflow-hidden rounded-xl">
              <YouTubeEmbed videoId="gMzIzvtmjBo" title="All DLC Weapons in Fire Emblem Fortune's Weave (Expansion Pass Showcase & Weapon Stats)" />
            </div>
            <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              MrEOD's weapon-stats showcase (embedded without a transcript; no verified English subtitles were available).
            </p>
          </div>
        </section>

        <NativeBannerAd />

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            What is still to come
          </h2>
          <p>
            Nintendo confirmed the pass releases in three waves, and Wave 1
            (additional weapons and outfits) is available now. Waves 2 and 3 are
            still ahead; their windows and contents are now pinned down by
            Nintendo’s official store page and corroborated by multiple outlets
            (RPG Site, Nintendo Life, KeenGamer, The Escapist, games24.blog).
          </p>
          <ul className="list-disc space-y-2 pl-6 text-gray-700 dark:text-gray-300">
            <li>
              <span className="font-medium">Wave 1 — out now (October 15, 2026):</span>{" "} the four prototype weapons (one per Flame Lord) plus a new appearance-changing outfit for each hero.
            </li>
            <li>
              <span className="font-medium">Wave 2 — Holiday 2026 (Winter 2026):</span>{" "} three Dagda deities join as playable companion units, plus additional special outfits.
            </li>
            <li>
              <span className="font-medium">Wave 3 — 2027:</span>{" "} new stories centered on the four Flame Lords (the game’s four protagonists), with additional allies and new classes.
            </li>
          </ul>
          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            The exact day-by-day dates for Waves 2 and 3 are set by Nintendo on
            the official store page; this page is updated as each wave lands.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            Frequently asked questions
          </h2>
          <dl className="space-y-5">
            {FAQS.map((item) => (
              <div key={item.question}>
                <dt className="font-semibold text-gray-900 dark:text-gray-100">
                  {item.question}
                </dt>
                <dd className="mt-1 text-gray-700 dark:text-gray-300">
                  {item.answer}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="space-y-4 rounded-2xl border border-white/10 bg-[#1b2130]/70 p-6 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100">
            How we verify this page
          </h2>
          <p>
            This is an independent, community-run fan resource and is not
            affiliated with Nintendo or Intelligent Systems. Every claim above
            is tied to Nintendo&apos;s official announcement; anything not yet
            confirmed by Nintendo is explicitly marked as to-be-confirmed rather
            than guessed. If official details change, the verified facts here
            are updated to match.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            Dagdan Collection and the Expansion Pass
          </h2>
          <p>
            Searches for the Dagdan Collection, the collector's edition, a physical copy and the Dagdan Collection unboxing all point to the same physical special edition, not to a second DLC tier. Nintendo's official store page lists its contents as a steelbook case, character art cards, a map of Dagda and an artbook; the base game released September 17, 2026.
          </p>
          <p>
            That edition is separate from the Expansion Pass described on this page. The official store page lists the Expansion Pass as its own paid DLC bundle, so owning the Dagdan Collection does not unlock Wave 1, Wave 2 or Wave 3. Check the eShop listing before you buy if your goal is the new units and story rather than the physical extras.
          </p>
        </section>

        <section className="space-y-6 rounded-2xl border border-white/10 bg-[#1b2130]/70 p-6 shadow-xl backdrop-blur-sm sm:p-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            Wave 1 in motion: DLC walkthrough
          </h2>
          <p>
            A full walkthrough of Expansion Pass Wave 1 for players who want to see the new content in context before deciding whether the pass is worth it. The captions confirm the three-wave structure and the prototype-weapon and outfit additions described in Nintendo's announcement.
          </p>
          <div className="mx-auto max-w-3xl overflow-hidden rounded-xl">
            <YouTubeEmbed
              videoId="MXjT0bbScoY"
              title="Fire Emblem Fortune's Weave - Full DLC WAVE 1 Walkthrough"
            />
          </div>
        </section>

      </main>
    </>
  );
}
