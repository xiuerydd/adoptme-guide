import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Adopt Me Earning Guide — Best Ways to Earn Bucks",
  description: "Learn how to earn Bucks fast in Adopt Me. Daily tasks, pet care, business stands, event bonuses, and the earning mistakes that slow you down.",
};

export default function EarningPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold text-primary mb-6">Adopt Me Earning Guide</h1>
      <p className="text-secondary mb-4">
        Bucks buy eggs, furniture, and cosmetics. They flow in steadily if you've got a daily routine, but knowing which activities pay the most per minute is what separates "I can buy an egg today" from "I've been grinding for a week."
      </p>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">Daily Bucks — What Pays</h2>
      <ul className="list-disc pl-6 text-secondary space-y-2 mb-6">
        <li><strong>Pet care</strong> — feeding, bathing, playing. Each interaction pays a small wage. More pets means a bigger daily total. Take care of your highest-rarity pets first — they've got the longest age timers</li>
        <li><strong>Daily tasks</strong> — login rewards and task boards give reliable Bucks. Don't skip these — they add up to several eggs per week for basically zero effort</li>
        <li><strong>Business stands</strong> — set up a lemonade or hot dog stand near the Nursery. Passive income while you're off doing other stuff</li>
        <li><strong>Obstacle Course</strong> — daily coin reward based on how fast you run it. Thirty seconds for a solid Bucks payout</li>
      </ul>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">Set It and Forget It (Passive Income)</h2>
      <p className="text-secondary mb-4">
        Business stands in high-traffic spots (near the Nursery, outside Pizza Place) earn you Bucks while you're playing minigames or caring for pets. You buy the stand once, then it just prints money. Check it every session to restock and collect — you'll get a free egg every few days for basically zero active effort.
      </p>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">Events = Money Time</h2>
      <p className="text-secondary mb-4">
        During seasonal events, Bucks earning rates often go up — double wages, extra task rewards, special coins. Grinding during events is the most time-efficient earning window in the game. Prioritize event earnings during those weeks because the extra currency also feeds your limited-pet fund.
      </p>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">Ways People Slow Themselves Down</h2>
      <ul className="list-disc pl-6 text-secondary space-y-2 mb-6">
        <li>Blowing Bucks on cosmetics — eggs first, furniture later</li>
        <li>Skipping daily tasks — your income tanks over a week</li>
        <li>Believing "free Bucks" sites — they're all account scams, every single one</li>
        <li>Buying cheap eggs over and over instead of saving for better ones — Cracked Egg binges cost more per rare pet than Royal Eggs</li>
      </ul>

      <p className="text-secondary">
        Spend those Bucks wisely: <Link href="/pets" className="text-primary hover:underline">Pets Guide</Link>. Event earning tips in <Link href="/events" className="text-primary hover:underline">Events Guide</Link>. <Link href="https://codes.robloxguides.xyz" className="text-primary hover:underline">Adopt Me codes</Link> for free Bucks.
      </p>
    </div>
  );
}
