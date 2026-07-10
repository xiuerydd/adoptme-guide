import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Adopt Me Stroller Guide — Rarity and Trading Values",
  description: "Complete guide to strollers in Adopt Me. Every stroller type, how rarity affects value, how to get rare ones, and what they're worth in trades.",
};

export default function StrollersPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold text-primary mb-6">Adopt Me Stroller Guide — Rarity and Trading</h1>
      <p className="text-secondary mb-4">
        Strollers seem like a cosmetic side thing until you realize some of them are worth more than mid-tier legendaries. The stroller market is weird — demand is driven by collectors, and values shift constantly. Here's what you need to know.
      </p>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">Stroller Types by Rarity</h2>
      <p className="text-secondary mb-4">
        Strollers come in Common, Uncommon, Rare, Ultra-Rare, and Limited. The first three are shop-bought or hatchable from the nursery egg. Ultra-Rare and Limited strollers are the ones that matter in trading — they're typically event-exclusive or from old updates that aren't coming back. <strong>Pumpkin Stroller</strong>, <strong>Heart Stroller</strong>, and <strong>Cloud Stroller</strong> are the classics that collectors chase.
      </p>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">How Values Work</h2>
      <ul className="list-disc pl-6 text-secondary space-y-2 mb-6">
        <li><strong>Event exclusivity</strong> — strollers from Halloween 2020 or the 2021 Christmas event are worth more because the supply is locked</li>
        <li><strong>Demand is niche</strong> — most players don't trade strollers, but the ones who do will overpay for the one they're missing</li>
        <li><strong>Condition matter</strong> — like pets, strollers don't wear out, but having multiple of a rare stroller drops its individual value</li>
        <li><strong>Trends shift</strong> — a stroller nobody wanted in January can spike in March if a YouTuber features it</li>
      </ul>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">How to Get Rare Strollers</h2>
      <p className="text-secondary mb-4">
        Most rare strollers come from <strong>limited-time events</strong>. If you weren't playing during the Halloween or Christmas event, you'll have to trade for them. The nursery egg sometimes drops strollers too, but the pool is huge and the chances of pulling a specific rare one are low. Your best bet is saving up good pets and watching trading servers for stroller collectors who are open to offers.
      </p>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">Strollers in the Trading Meta</h2>
      <p className="text-secondary mb-4">
        Strollers are a side market, not the main event. If you're trying to build a collection or flip items, they're worth knowing about. But if your goal is high-tier pets, don't park your value in strollers — they're harder to liquidate than neon legendaries. Pick them up as trade filler when someone's desperate to complete a set, not as a primary investment.
      </p>

      <p className="text-secondary">
        Want to know what your whole inventory is worth? The <Link href="/pets-value" className="text-primary hover:underline">Pet Values Guide</Link> breaks down demand across all items. And check <Link href="https://codes.robloxguides.xyz" className="text-primary hover:underline">Adopt Me codes</Link> — you might get a stroller from a free reward.
      </p>
    </div>
  );
}
