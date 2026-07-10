import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Age Up Potions & Tricks in Adopt Me — Fastest Way to Full Grown",
  description: "How age-up potions work in Adopt Me, the fastest way to reach full grown, and key tips for neon fusion. Stop wasting time and start aging smarter.",
};

export default function AgeUpPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold text-primary mb-6">Age Up Potions & Tricks in Adopt Me</h1>
      <p className="text-secondary mb-4">
        Aging up pets is the slowest grind in Adopt Me. It takes hours to go from Newborn to Full Grown, and if you're making neons or megas, you're doing it four times over. Age Up Potions speed that up dramatically — but only if you use them right.
      </p>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">How Aging Works</h2>
      <p className="text-secondary mb-4">
        Every pet starts as a newborn and progresses through Junior, Pre-Teen, Teen, Post-Teen, and finally Full Grown. Each stage takes roughly the same amount of time — about 2-3 hours of active play to reach Full Grown from scratch. Tasks, mini-games, and just having the pet out all count toward age progress. You don't need to be doing something specific; passive time with the pet equipped adds up.
      </p>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">Age Up Potion Types</h2>
      <ul className="list-disc pl-6 text-secondary space-y-2 mb-6">
        <li><strong>Small Age Up Potion</strong> — moves your pet one stage forward. Best for skipping the early levels that feel slowest</li>
        <li><strong>Big Age Up Potion</strong> — jumps multiple stages at once, usually straight to Post-Teen or Full Grown depending on the pet</li>
        <li><strong>Task Potion</strong> — not age-related, but useful because tasks contribute to age. It auto-completes a task so your pet's progress bar keeps ticking</li>
      </ul>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">The Fastest Route to Full Grown</h2>
      <p className="text-secondary mb-4">
        Stacking methods is the only real strategy. Use a Big Age Up Potion to blast through the early stages, then park your pet in a pet bed or stroller while you do other things — the age timer runs regardless. If you've got multiple pets to grind, rotate them. The most efficient players keep four pets out at once (one main, plus three in strollers) so all of them age simultaneously.
      </p>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">Neon Fusion Tips</h2>
      <p className="text-secondary mb-4">
        Making a neon requires four Full Grown pets of the same type. That's the painful part — not the fusion itself, but getting all four to max age. Use Age Up Potions on the last pet to finish, not the first one. The logic is simple: the first three can grind age passively while you're playing, but that fourth one is the bottleneck. Potions close the gap fastest when the finish line is in sight.
      </p>
      <p className="text-secondary mb-4">
        Mega Neon follows the same logic but requires four neons. Same strategy applies — grind three neons, potion the last one over the line. It's expensive in potion costs, but it's faster by days.
      </p>

      <p className="text-secondary">
        Once you've got your neons, check the <Link href="/trading" className="text-primary hover:underline">Trading Guide</Link> to get the best deals on them. And never skip <Link href="https://codes.robloxguides.xyz" className="text-primary hover:underline">Adopt Me codes</Link> — free potions are always worth claiming.
      </p>
    </div>
  );
}
