import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Adopt Me Pet Values Guide — Current Pet Trading Values",
  description: "Up-to-date Adopt Me pet values for trading. Rarity tiers, age and Neon multipliers, how demand moves the market, and how to make fair trades safely.",
};

export default function PetsValuePage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold text-primary mb-6">Adopt Me Pet Values Guide</h1>
      <p className="text-secondary mb-4">
        Knowing what your pets are worth is the single most important trading skill. Values shift constantly with new events, retirements, and changes in demand — a pet that trades high today can slide next season. Here's what actually moves the needle.
      </p>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">Rarity Tiers at a Glance</h2>
      <ul className="list-disc pl-6 text-secondary space-y-2 mb-6">
        <li><strong>Common</strong> — starter pets, barely any trade value (Cat, Dog, Otter, Buffalo)</li>
        <li><strong>Uncommon</strong> — a step up, easy to trade in bulk (Fennec Fox, Snow Cat, Chocolate Labrador)</li>
        <li><strong>Rare</strong> — medium value, common trade bait (Koala, Emu, Bunny, Snowman)</li>
        <li><strong>Ultra-Rare</strong> — high value, people actually ask for these (Horse, Ginger Cat, Sloth, Flamingo)</li>
        <li><strong>Legendary</strong> — top of the market (Shadow Dragon, Frost Dragon, Giraffe, Bat Dragon)</li>
      </ul>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">What Actually Drives Value</h2>
      <p className="text-secondary mb-4">
        Rarity is just the starting point. Four things push a pet above or below its tier line:
      </p>
      <ul className="list-disc pl-6 text-secondary space-y-2 mb-6">
        <li><strong>Age</strong> — a Full-Grown pet trades higher than a Newborn. Players pay a premium to skip the age-up grind</li>
        <li><strong>Neon &amp; Mega Neon</strong> — fuse four into a Neon, sixteen into a Mega. The value multiplies way past the parts</li>
        <li><strong>Demand</strong> — a high-demand ultra-rare can out-trade a low-demand legendary. Watch what people are actually asking for</li>
        <li><strong>Limited / retired</strong> — pets from old events that can't be obtained anymore. Supply's capped, value holds</li>
      </ul>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">Reading the Market Day to Day</h2>
      <p className="text-secondary mb-4">
        Before any trade, check recent completed trades and active offers for the same pet. Value sites and trading Discords give you a ballpark, but the live offer in front of you is the real price. If multiple people want your pet, you've got leverage — ask for a small overpay. If you're the one chasing a pet, expect to bring something desirable, not a lowball.
      </p>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">Keeping Trades Fair</h2>
      <ul className="list-disc pl-6 text-secondary space-y-2 mb-6">
        <li>Unlock the trading license before you negotiate — it protects both sides</li>
        <li>Trade equal for equal. "Winning" a trade usually means the other side got scammed</li>
        <li>Match age and Neon status on both sides or adjust the count</li>
        <li>Be patient — the right offer shows up. A rushed trade is a bad trade</li>
      </ul>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">Scams to Watch For</h2>
      <p className="text-secondary mb-4">
        Never "trust trade" outside the official system, never send a pet "first to prove good faith," and screenshot every offer. If a deal looks too good — a legendary for a common — it's a bait-and-switch. Use only the in-game trade window so both sides confirm before anything moves.
      </p>

      <p className="text-secondary">
        More trading advice: <Link href="/trading" className="text-primary hover:underline">Trading Guide</Link>. Grab <Link href="https://codes.robloxguides.xyz" className="text-primary hover:underline">Adopt Me codes</Link> for free items to build your inventory.
      </p>
    </div>
  );
}
