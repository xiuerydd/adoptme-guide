import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Adopt Me Minigames Guide — Best Ways to Earn Coins",
  description: "Learn about all Adopt Me minigames. Obstacle Course, Fishing, Pizza Place, and seasonal games. Which ones give the best coin rewards and how to play efficiently.",
};

export default function MinigamesPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold text-primary mb-6">Adopt Me Minigames Guide</h1>
      <p className="text-secondary mb-4">
        Minigames are the best way to earn extra Bucks and items outside your daily pet care routine. Some are always around and give reliable income. Others only show up during events with exclusive rewards. Knowing which ones pay the most per minute helps you decide where to spend your time.
      </p>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">Games You Can Always Play</h2>
      <ul className="list-disc pl-6 text-secondary space-y-2 mb-6">
        <li><strong>Obstacle Course</strong> — time trial with a daily coin reward based on your fastest lap. A clean run takes about 30 seconds and has one of the best Bucks-per-minute rates in the game. Learn the route until every jump is muscle memory</li>
        <li><strong>Fishing</strong> — catch fish at the pond, sell them for Bucks, or use them in potions. Different fish show up at different times of day. The rod upgrade pays for itself within a few sessions</li>
        <li><strong>Pizza Place</strong> — work delivery driver. Tips depend on speed and accuracy. Busy periods (evenings in-game) pay better than quiet shifts</li>
      </ul>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">Seasonal Games</h2>
      <ul className="list-disc pl-6 text-secondary space-y-2 mb-6">
        <li><strong>Halloween Candy Maze</strong> — navigate a maze for candy corn. Only in October. The maze layout changes daily</li>
        <li><strong>Christmas Gift Wrap</strong> — wrap gifts for NPCs against the clock. Rewards exclusive wrapping paper and winter tokens</li>
        <li><strong>Summer Beach Volleyball</strong> — team tournament, event currency payouts. Play with friends for coordination bonuses</li>
        <li><strong>Easter Egg Hunt</strong> — find hidden eggs around the map. Rewards egg tokens for limited pets</li>
      </ul>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">Which Ones Are Worth Your Time</h2>
      <p className="text-secondary mb-4">
        Not all minigames pay the same for the effort. The Obstacle Course has the best Bucks-per-minute — it's 30 seconds for a generous daily bonus. Fishing pays less but it's chill and works well while you're waiting for other stuff. Event minigames usually have the best rewards but only during their season — prioritize them over permanent games while they're active.
      </p>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">Quick Farming Tips</h2>
      <ul className="list-disc pl-6 text-secondary space-y-2 mb-6">
        <li>Hit the Obstacle Course every day — under a minute for reliable Bucks</li>
        <li>During events, play event minigames first — that exclusive currency is worth more</li>
        <li>Team up with friends for bonus earnings in team-based games</li>
        <li>Watch for double-reward weekends — plan your play time around them</li>
      </ul>

      <p className="text-secondary">
        More earning strategies: <Link href="/earning" className="text-primary hover:underline">Earning Guide</Link>. Pet care tips: <Link href="/pets" className="text-primary hover:underline">Pets Guide</Link>. Check <Link href="https://codes.robloxguides.xyz" className="text-primary hover:underline">active Adopt Me codes</Link> for freebies.
      </p>
    </div>
  );
}
