import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import NativeBannerAd from "@/components/NativeBannerAd";
import { JsonLd } from "@/components/JsonLd";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import { buildBreadcrumbSchema, generateFAQSchema, generateSEOMetadata } from "@/lib/seo";
import tiersData from "@/data/class-tiers.json";
import classesData from "@/data/classes.json";

const tiers = tiersData.tiers;
const classes = classesData.classes;

const FAQS = [
  {
    question: "How do you change class in Fortune\u0027s Weave?",
    answer:
      "Exams are taken from the exam proctor in Dagsion. Beginner, specialty and advanced exams sit behind separate tabs, and each tier opens up as you progress, reportedly at Renown level 4 for specialty and Renown level 8 for advanced.",
  },
  {
    question: "Do class bonuses stay after you change class again?",
    answer:
      "Mastery abilities do. Each class has a mastery ability, such as Defence Basics or Magic Basics, and mastering the class before moving on keeps that bonus. Class-specific growth additions apply while you are in that class, which is why beginner classes are worth mastering rather than skipping.",
  },
  {
    question: "Are some classes locked to one route?",
    answer:
      "Yes. Ranger, Troubadour, Caladrias, Dragoon and Blacksmith are all reported as route-specific, and the Drink Recipe quest chain grants access to Ranger and Troubadour regardless of which route choices you made, which makes it the one side quest with a class reward.",
  },
  {
    question: "Why do some class entries say not recorded?",
    answer:
      "Because no source has reported that field yet. Class data on this page is compiled from in-game screens, captures and cross-checked reports rather than from a full stat export, so fields without a report stay explicitly empty instead of being filled with a plausible number, and the class planner reports the same gap in its output. Growth modifiers are the exception: those are printed on the status screen, so every class on the growth rate table carries a recorded value.",
  },
];

export const metadata: Metadata = generateSEOMetadata({
  title: "Classes and Certification Exams",
  description:
    "The Fire Emblem: Fortune\u0027s Weave class tiers, the exam proctor in Dagsion, Renown gates, and every route-specific class recorded so far.",
  path: "/classes/",
});

export default function ClassesPage() {
  const breadcrumb = buildBreadcrumbSchema([
    { name: "Home", item: "/" },
    { name: "Classes", item: "/classes/" },
  ]);

  return (
    <>
      <JsonLd data={[breadcrumb, generateFAQSchema(FAQS)]} />
      <PageHeader
        title="Classes and Certification Exams"
        description="Every recorded tier, the five beginner classes worth mastering, and the route-locked options that change what a unit can become. Here is the system and where it opens up."
        path="/classes/"
      />
      <main className="container-site space-y-12 pb-16">
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            How the class system works
          </h2>
          <p>
            Classes are organised into tiers. Base holds the two starting classes, Beginner, Specialty, Advanced and Master form the normal climb, and Divine and Enemy Only sit outside it. Changing
            class is not automatic; you take an exam from the proctor in Dagsion, and the exam list is
            split into tabs by tier. The higher tabs open as the run progresses, reportedly at Renown
            level 4 for specialty exams and Renown level 8 for advanced ones.
          </p>
          <p>
            Two things make the system deeper than a simple upgrade ladder. First, growth rates depend
            on the class and the character together, so the same unit trains differently depending on
            where you park it; the per-class modifiers are tabulated on{" "}
            <a href="/growth-rates/" className="underline">
              the growth rate page
            </a>
            . Second, each class carries base stat modifiers and a mastery ability; a
            beginner class you master before moving on leaves you with a permanent ability, which is
            why the low tiers are worth finishing rather than skipping.
          </p>
        </section>

        {/* 黄金次屏 Adsterra 原生信息流广告位 */}
        <NativeBannerAd />

        {/* Tactical Video Guide & Field Breakdown */}
        <section className="space-y-6 rounded-2xl border border-white/10 bg-[#1b2130]/70 p-6 shadow-xl backdrop-blur-sm sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#d3b475] uppercase">
                <span className="h-2 w-2 rounded-full bg-[#d3b475] animate-pulse" />
                Verified Video Intel &middot; Audio Transcript
              </span>
              <h2 className="mt-1 text-xl font-bold text-white sm:text-2xl">
                Class Progression &amp; Stat Scaling Masterclass
              </h2>
            </div>
            <div className="text-xs text-zinc-600 dark:text-zinc-400">
              Coverage by <span className="font-medium text-zinc-200">Jay Dunna</span> &middot; Verified English Captions
            </div>
          </div>

          <div className="mx-auto max-w-3xl overflow-hidden rounded-xl">
            <YouTubeEmbed
              videoId="4eAmLCXvqRQ"
              title="Fire Emblem: Fortune's Weave CLASS GUIDE"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 pt-2 md:grid-cols-3">
            <div className="rounded-xl border border-white/5 bg-black/40 p-4 space-y-2">
              <span className="text-xs font-mono font-bold text-[#d3b475] uppercase tracking-wider">
                01 &middot; Certification Tiers
              </span>
              <h3 className="text-sm font-semibold text-white">Renown Gate Milestones</h3>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Beginner exams are ready on arrival in Dagsion. Specialty classes unlock at Renown level 4, and Advanced exams become accessible at Renown level 8. Route-locked classes (such as Caladrias, Troubadour, and Dragoon) are specific to route paths.
              </p>
            </div>
            <div className="rounded-xl border border-white/5 bg-black/40 p-4 space-y-2">
              <span className="text-xs font-mono font-bold text-[#d3b475] uppercase tracking-wider">
                02 &middot; Combat Formula
              </span>
              <h3 className="text-sm font-semibold text-white">Attack Speed &amp; Pursuit Rules</h3>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Attack Speed is calculated as <code>Speed + Build - Weapon Weight</code>. Securing an advantage of 4 points or higher over an opponent guarantees an automatic follow-up pursuit strike, making constitution and equipment weight vital.
              </p>
            </div>
            <div className="rounded-xl border border-white/5 bg-black/40 p-4 space-y-2">
              <span className="text-xs font-mono font-bold text-[#d3b475] uppercase tracking-wider">
                03 &middot; Mastery Stacking
              </span>
              <h3 className="text-sm font-semibold text-white">Permanent Skill Inheritance</h3>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Mastering a class permanently unlocks its passive skill for other class configurations. Priority masteries include Myrmidon&apos;s <em>Ravaging Arts</em> (+6 critical damage), Archer&apos;s <em>Crescendo</em> (up to +30 Hit), and Soldier&apos;s <em>Defense Basics</em>.
              </p>
            </div>
          </div>
        </section>

        {/* Video intel: a4Y4iScdTkA (LinkKing7) — pre-release Direct analysis, verified English captions */}
        <section className="space-y-5 rounded-2xl border border-white/10 bg-[#1b2130]/70 p-6 shadow-xl backdrop-blur-sm sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#d3b475] uppercase">
                <span className="h-2 w-2 rounded-full bg-[#d3b475] animate-pulse" />
                Video intel &middot; creator analysis (pre-release) &middot; verified English captions
              </span>
              <h2 className="mt-1 text-xl font-bold text-white sm:text-2xl">
                Pre-release system overview (archived)
              </h2>
            </div>
            <div className="text-xs text-zinc-600 dark:text-zinc-400">
              Coverage by <span className="font-medium text-zinc-200">LinkKing7</span> &middot;{" "}
              <span className="font-mono">a4Y4iScdTkA</span>
            </div>
          </div>

          <div className="mx-auto max-w-3xl overflow-hidden rounded-xl">
            <YouTubeEmbed
              videoId="a4Y4iScdTkA"
              title="Fortune's Weave's NEW Class System Is WAY Deeper Than We Thought"
            />
          </div>

          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            LinkKing7&apos;s pre-release breakdown, recorded from the game&apos;s reveal Direct before launch, walks through how the class tiers, weapon access and promotion structure were presented. Because it predates the verified class data on this page, treat it as historical context about the reveal, not as a current class reference: several specifics the creator flags as uncertain — exact promotion levels, class counts and weapon access — were not yet final at the time. The structured class tables above remain the authoritative source.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            The recorded tiers
          </h2>
          <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">
            A field that reads Not recorded means no source we checked has established that value. The
            row stays visible on purpose: knowing a class exists with an unpublished modifier is more
            useful than hiding the class, and it tells you which number is still worth measuring in
            game.
          </p>
          <div className="space-y-4">
            {tiers.map((tier) => (
              <article
                key={tier.id}
                className="rounded-lg border border-gray-200 p-5 dark:border-gray-800"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                    {tier.name}
                  </h3>
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {classes.filter((entry) => entry.tier === tier.name.replace(" Classes", "")).length + " classes recorded"}
                  </span>
                </div>
                <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">{tier.unlock}</p>
                <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">{tier.notes}</p>
                {tier.conflict ? (
                  <p className="mt-2 text-xs text-gray-600 dark:text-gray-400">{tier.conflict}</p>
                ) : null}
              </article>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            Recorded classes
          </h2>
          <p>
            Every class recorded so far, with its weapon set, movement type, mastery ability and any
            route restriction. Fields a source has not reported are marked rather than estimated.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="border-b border-gray-300 text-left dark:border-gray-700">
                  <th className="py-2 pr-4">Class</th>
                  <th className="py-2 pr-4">Tier</th>
                  <th className="py-2 pr-4">Weapons</th>
                  <th className="py-2 pr-4">Movement</th>
                  <th className="py-2 pr-4">Mastery</th>
                  <th className="py-2">Routes</th>
                </tr>
              </thead>
              <tbody>
                {classes.map((entry) => (
                  <tr
                    key={entry.id}
                    className="border-b border-gray-200 align-top dark:border-gray-800"
                  >
                    <td className="py-3 pr-4 font-semibold text-gray-900 dark:text-gray-100">
                      {entry.name}
                    </td>
                    <td className="py-3 pr-4">{entry.tier}</td>
                    <td className="py-3 pr-4">{entry.weapons}</td>
                    <td className="py-3 pr-4">{entry.movement}</td>
                    <td className="py-3 pr-4">{entry.mastery}</td>
                    <td className="py-3">{entry.routes ? entry.routes.join(", ") : "-"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            Route-specific classes
          </h2>
          <p>
            Some classes only exist for certain routes, and they are the reason two players running
            different Flame Lords end up with genuinely different rosters. Ranger is reported as
            Leda&apos;s route-specific option and is described as dancer-like; Troubadour appears on
            more than one route; Caladrias and Dragoon are reported as Cai&apos;s extras; Blacksmith is
            reported for Dietrich. Finishing the Leaf and Drink Recipe chain grants Ranger and
            Troubadour as well, which makes that side quest the one chain with a class reward attached.
          </p>
          <p>
            Class names taken from spoken walkthroughs can be mangled by auto-captions, so names that
            have not been cross-checked carry a note saying so instead of being quietly normalised.
            Where a class is listed without stats, that means the sources checked have not reported the
            numbers yet.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            How growth rates and modifiers interact
          </h2>
          <p>
            Class growth additions apply while you are in the class, and they stack onto the
            character&apos;s own growths. Gladiator is the clearest example: it adds ten points of HP
            growth and ten points of Strength growth and nothing else, which makes it a class you sit
            in while you want physical growth rather than one you stay in for utility. Diviner takes
            the opposite approach, reducing Strength while raising magic, and its mastery ability adds
            both Magic and Resistance.
          </p>
          <p>
            Base stat modifiers are separate from growth. They apply immediately to the unit&apos;s
            stats, which is why a class with a single modifier can be worth a temporary exam: Hunter
            adds one point of Speed, and Speed is what decides whether a unit doubles, so a small
            number in the right place changes the arithmetic of a fight.
          </p>
        </section>

        <section className="space-y-5 rounded-2xl border border-white/10 bg-[#1b2130]/70 p-6 shadow-xl backdrop-blur-sm sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#d3b475] uppercase">
                <span className="h-2 w-2 rounded-full bg-[#d3b475] animate-pulse" />
                Video intel &middot; creator walkthrough
              </span>
              <h2 className="mt-1 text-xl font-bold text-white sm:text-2xl">
                A creator ranking of the classes
              </h2>
            </div>
            <div className="text-xs text-zinc-600 dark:text-zinc-400">
              <span className="font-medium text-zinc-200">Jay Dunna</span> &middot;{" "}
              <span className="font-mono">dHwnoUmXZ6Q</span>
            </div>
          </div>
          <div className="mx-auto max-w-3xl overflow-hidden rounded-xl">
            <YouTubeEmbed videoId="dHwnoUmXZ6Q" title="BEST CLASS Tier List in Fire Emblem: Fortune's Weave" />
          </div>
          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            {"Its English captions were transcribed on 2026-09-30. It ranks seventeen advanced classes from best to worst across parts one and two of hard mode, and the reasoning is more useful than the order: the sword class lands in the upper band on speed and critical damage with the caveat that a plan which depends on a critical is a plan that fails quietly, and the mounted support class sits at the top for what it does to a unit's growth rather than to its combat numbers. One tip is mechanical and worth having regardless of the ranking: the class screen prints its growth rates while the left trigger is held, which is how the creator reads every class in the video."}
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
There is no single answer to which are the Fire Emblem: Fortune&apos;s Weave best classes, because the certification climb is about which weapon types a unit can carry rather than one optimal pick. The Fire Emblem: Fortune&apos;s Weave classes are ordered below by what each tier unlocks rather than by a score. Each certification a unit passes grants the matching Advanced License, which is the credential that lets the unit actually deploy in that class during a battle &mdash; beginner licenses open at Renown 4 and Advanced Licenses at Renown 8. For a per-character recommendation instead of a class-wide one, the Class Certification Planner works through which Advanced License each recruited unit should chase.
          </p>
        </section>
      
        {/* Video intel - LinkKing7 - verified English captions - transcribed 2026-10-01 */}
        <section className="space-y-5 rounded-2xl border border-white/10 bg-[#1b2130]/70 p-6 shadow-xl backdrop-blur-sm sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#d3b475] uppercase">
                <span className="h-2 w-2 rounded-full bg-[#d3b475] animate-pulse" />
                Video intel &middot; creator walkthrough
              </span>
              <h2 className="mt-1 text-xl font-bold text-white sm:text-2xl">
                Early Class Guide - COMPLETE Beginner and Specialty Breakdown
              </h2>
            </div>
            <div className="text-xs text-zinc-600 dark:text-zinc-400">
              <span className="font-medium text-zinc-200">LinkKing7</span> &middot;{" "}
              <span className="font-mono">9bo9OzBPrHI</span>
            </div>
          </div>
          <div className="mx-auto max-w-3xl overflow-hidden rounded-xl">
            <YouTubeEmbed
              videoId="9bo9OzBPrHI"
              title="Early Class Guide - COMPLETE Beginner and Specialty Breakdown"
            />
          </div>
          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            A beginner and specialty class breakdown explaining which classes open up early and how the certification exams gate progression in Fortune's Weave.
          </p>
        </section>


        {/* Video intel - Jay Dunna - verified English captions - transcribed 2026-10-01 */}
        <section className="space-y-5 rounded-2xl border border-white/10 bg-[#1b2130]/70 p-6 shadow-xl backdrop-blur-sm sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#d3b475] uppercase">
                <span className="h-2 w-2 rounded-full bg-[#d3b475] animate-pulse" />
                Video intel &middot; creator walkthrough
              </span>
              <h2 className="mt-1 text-xl font-bold text-white sm:text-2xl">
                ALL MASTER CLASSES in Fire Emblem: Fortune's Weave
              </h2>
            </div>
            <div className="text-xs text-zinc-600 dark:text-zinc-400">
              <span className="font-medium text-zinc-200">Jay Dunna</span> &middot;{" "}
              <span className="font-mono">hTgYdPvR7gI</span>
            </div>
          </div>
          <div className="mx-auto max-w-3xl overflow-hidden rounded-xl">
            <YouTubeEmbed
              videoId="hTgYdPvR7gI"
              title="ALL MASTER CLASSES in Fire Emblem: Fortune's Weave"
            />
          </div>
          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            A breakdown of every master class in Fortune's Weave, covering what each unlocks and how it sits above the advanced tier.
          </p>
        </section>


        {/* Video intel - Jay Dunna - verified English captions - transcribed 2026-10-01 */}
        <section className="space-y-5 rounded-2xl border border-white/10 bg-[#1b2130]/70 p-6 shadow-xl backdrop-blur-sm sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#d3b475] uppercase">
                <span className="h-2 w-2 rounded-full bg-[#d3b475] animate-pulse" />
                Video intel &middot; creator walkthrough
              </span>
              <h2 className="mt-1 text-xl font-bold text-white sm:text-2xl">
                ALL DIVINE CLASSES in Fire Emblem: Fortune's Weave
              </h2>
            </div>
            <div className="text-xs text-zinc-600 dark:text-zinc-400">
              <span className="font-medium text-zinc-200">Jay Dunna</span> &middot;{" "}
              <span className="font-mono">yOaFBag1jUk</span>
            </div>
          </div>
          <div className="mx-auto max-w-3xl overflow-hidden rounded-xl">
            <YouTubeEmbed
              videoId="yOaFBag1jUk"
              title="ALL DIVINE CLASSES in Fire Emblem: Fortune's Weave"
            />
          </div>
          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            A breakdown of the divine classes in Fortune's Weave, the tier above master and what sets those units apart.
          </p>
        </section>

              {/* Video intel: T0t8u4gxKIo */}
        <section className="space-y-5 rounded-2xl border border-white/10 bg-[#1b2130]/70 p-6 shadow-xl backdrop-blur-sm sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#d3b475] uppercase">
                <span className="h-2 w-2 rounded-full bg-[#d3b475] animate-pulse" />
                Video intel &middot; verified English captions
              </span>
              <h2 className="mt-1 text-xl font-bold text-white sm:text-2xl">How to Unlock BLACKSMITH CLASS in Fire Emblem: Fortune's Weave</h2>
            </div>
            <div className="text-xs text-zinc-600 dark:text-zinc-400">
              <span className="font-medium text-zinc-200">Jay Dunna</span> &middot;{" "}
              <span className="font-mono">T0t8u4gxKIo</span>
            </div>
          </div>
          <div className="mx-auto max-w-3xl overflow-hidden rounded-xl">
            <YouTubeEmbed videoId="T0t8u4gxKIo" title="How to Unlock BLACKSMITH CLASS in Fire Emblem: Fortune's Weave" />
          </div>
          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">Creator walkthrough for reaching the Blacksmith class, the fastest-rising class interest in the latest trends batch.</p>
          <div className="mt-4 rounded-xl border border-white/10 bg-black/20 p-4">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#d3b475]">Caption highlights</p>
            <ul className="list-disc space-y-1 pl-5 text-sm leading-relaxed text-zinc-300">
              <li>Blacksmith is a melee attacker that also casts black magic &mdash; an axe-and-magic user.</li>
              <li>Its signature ability gives about a 10% chance to spend no weapon durability when you use a combat art.</li>
              <li>Route-locked to Dietrich&apos;s path, but once unlocked it stays on every playthrough (load Dietrich, unlock, leave).</li>
              <li>Unlock at Smyrnos&apos;s temple: upgrade 10 different weapons or combat arts at the temple reception; 20-cost upgrades are efficient.</li>
              <li>Short on upgrade materials (Magic Echo Shards)? Use Dagda with Dietrich&apos;s Answerer&apos;s Cry to generate them; a carriage to low-level regions also farms renown and materials (auto-battle at high level).</li>
            </ul>
            <p className="mt-3 text-xs text-zinc-600 dark:text-zinc-400">Summarised from the creator&apos;s auto-generated English captions and reworded; treat names and figures as the creator&apos;s wording rather than checked values.</p>
          </div>
        </section>

        {/* Video intel: uRdSyFfl7pc */}
        <section className="space-y-5 rounded-2xl border border-white/10 bg-[#1b2130]/70 p-6 shadow-xl backdrop-blur-sm sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#d3b475] uppercase">
                <span className="h-2 w-2 rounded-full bg-[#d3b475] animate-pulse" />
                Video intel &middot; verified English captions
              </span>
              <h2 className="mt-1 text-xl font-bold text-white sm:text-2xl">How to Unlock ALL MASTER CLASSES in Fire Emblem: Fortune's Weave</h2>
            </div>
            <div className="text-xs text-zinc-600 dark:text-zinc-400">
              <span className="font-medium text-zinc-200">Jay Dunna</span> &middot;{" "}
              <span className="font-mono">uRdSyFfl7pc</span>
            </div>
          </div>
          <div className="mx-auto max-w-3xl overflow-hidden rounded-xl">
            <YouTubeEmbed videoId="uRdSyFfl7pc" title="How to Unlock ALL MASTER CLASSES in Fire Emblem: Fortune's Weave" />
          </div>
          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">Walkthrough for unlocking every master class in Fortune's Weave, useful alongside the class tier reference on this page.</p>
          <div className="mt-4 rounded-xl border border-white/10 bg-black/20 p-4">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#d3b475]">Caption highlights</p>
            <ul className="list-disc space-y-1 pl-5 text-sm leading-relaxed text-zinc-300">
              <li>Six master classes, each unlocked by repairing one of the six god temples.</li>
              <li>Marth&apos;s Temple &rarr; Sword Master (needs the Lazan Ibata item).</li>
              <li>Smyrnos&apos;s Temple &rarr; the top-tier master class (needs an Alamet item, found south at Dew Bridge).</li>
              <li>Aurora&apos;s Temple &rarr; War Monk (needs a Blue Gem plus five Angelica; gather at Pale Raven&apos;s Perch or Starbirth Garden).</li>
              <li>Kalla&apos;s Temple &rarr; Bow Knight. Credna&apos;s Temple &rarr; Great Knight. Jurah&apos;s Temple &rarr; Valkyrium (learn a spell first).</li>
              <li>Beyond master there is a divine tier; you can also challenge each god in a class battle for their special item.</li>
            </ul>
            <p className="mt-3 text-xs text-zinc-600 dark:text-zinc-400">Summarised from the creator&apos;s auto-generated English captions and reworded; treat names and figures as the creator&apos;s wording rather than checked values.</p>
          </div>
        </section>

        {/* Video intel: _yDRqg5qo5M */}
        <section className="space-y-5 rounded-2xl border border-white/10 bg-[#1b2130]/70 p-6 shadow-xl backdrop-blur-sm sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#d3b475] uppercase">
                <span className="h-2 w-2 rounded-full bg-[#d3b475] animate-pulse" />
                Video intel &middot; verified English captions
              </span>
              <h2 className="mt-1 text-xl font-bold text-white sm:text-2xl">EVERY CLASS BREAKDOWN in Fire Emblem: Fortune's Weave (All 58 Classes)</h2>
            </div>
            <div className="text-xs text-zinc-600 dark:text-zinc-400">
              <span className="font-medium text-zinc-200">Jay Dunna</span> &middot;{" "}
              <span className="font-mono">_yDRqg5qo5M</span>
            </div>
          </div>
          <div className="mx-auto max-w-3xl overflow-hidden rounded-xl">
            <YouTubeEmbed videoId="_yDRqg5qo5M" title="EVERY CLASS BREAKDOWN in Fire Emblem: Fortune's Weave (All 58 Classes)" />
          </div>
          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">Full breakdown of all 58 classes recorded for Fortune's Weave, a broad companion to the tier and exam guidance here.</p>
          <div className="mt-4 rounded-xl border border-white/10 bg-black/20 p-4">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#d3b475]">Caption highlights</p>
            <ul className="list-disc space-y-1 pl-5 text-sm leading-relaxed text-zinc-300">
              <li>Walks through all 58 recorded classes and the stat gains each one grants.</li>
              <li>Beginner standout: the Ornery Rider gives the highest beginner stat gain (the creator cites roughly 35 above the rest); the Diviner is the caster-focused beginner.</li>
              <li>Specialty casters (Shaman, Archer, Priest, Pugilist) reach 350+ total stat gain; Pugilist&apos;s gain is called especially strong.</li>
              <li>Master classes grant about 70+ total stats, with speed around +20.</li>
              <li>Some classes are gender-locked (girls only).</li>
            </ul>
            <p className="mt-3 text-xs text-zinc-600 dark:text-zinc-400">Summarised from the creator&apos;s auto-generated English captions and reworded; class names follow the creator&apos;s wording, and figures stay the creator&apos;s rather than checked values.</p>
          </div>
        </section>


</main>
    </>
  );
}
