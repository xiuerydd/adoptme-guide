import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Adopt Me Events Guide — Seasonal Events and Limited Pets",
  description: "Complete Adopt Me seasonal events guide. Halloween, Christmas, Summer Festival, Easter — limited pets, currency, and tips to maximize each event window.",
};

export default function EventsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold text-primary mb-6">Adopt Me Events Guide</h1>
      <p className="text-secondary mb-4">
        Seasonal events drop Adopt Me's most exclusive content — limited pets, unique furniture, special currencies that vanish when the event's over. Playing hard during event windows is the fastest way to grow your collection, because those limited items usually climb in value afterward.
      </p>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">The Big Ones</h2>
      <ul className="list-disc pl-6 text-secondary space-y-2 mb-6">
        <li><strong>Halloween Event</strong> (October) — candy corn currency, spooky pets (ghost, skeleton, bat), haunted house decorations. Best event for rare pet releases</li>
        <li><strong>Christmas Event</strong> (December) — gift tokens, winter pets (polar bear, reindeer, yeti), snowy furniture. Usually has the most generous daily rewards</li>
        <li><strong>Summer Festival</strong> (June-August) — beach tokens, tropical pets (sea turtle, parrot, dolphin), pool decorations. Longest window, so you've got more time to grind</li>
        <li><strong>Easter Event</strong> (April) — egg tokens, bunny-themed pets, pastel decor. Usually involves an egg hunt that rewards exploring the map</li>
        <li><strong>Smaller events</strong> — Valentine's Day, St. Patrick's Day, others with shorter windows but still exclusive items</li>
      </ul>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">Making the Most of Event Windows</h2>
      <ul className="list-disc pl-6 text-secondary space-y-2 mb-6">
        <li>Check the Event Board every day for active events and new tasks</li>
        <li>Don't skip a single day on the daily task chain — missing one can cost you a full limited pet</li>
        <li>Save event currency for rare stuff, not cheap consumables</li>
        <li>Trade your event duplicates right after the event ends — that's when values peak before they settle</li>
        <li>Keep at least one of each limited pet before you start trading extras</li>
      </ul>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">Plan Ahead, Relax Later</h2>
      <p className="text-secondary mb-4">
        Events run on a predictable schedule, so you can plan your saving and grinding around them. Stack extra Bucks in the month before a major event so you can focus entirely on limited items instead of scrambling for basics. If you've got your eye on a summer pet, start saving in May. That kind of advance planning turns event season from a panic grind into a chill collection run.
      </p>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">Event Season Is Also Scam Season</h2>
      <p className="text-secondary mb-4">
        Scammers love events. They'll offer to sell event currency or items for Robux outside the game. Every single one of these is against Roblox rules, and you'll almost certainly lose both your Robux and your items. Trade event stuff only through the official in-game trading window — don't take it outside.
      </p>

      <p className="text-secondary">
        Pet values after events: <Link href="/pets" className="text-primary hover:underline">Pets Guide</Link>. Bucks strats: <Link href="/earning" className="text-primary hover:underline">Earning Guide</Link>. Check <Link href="https://codes.robloxguides.xyz" className="text-primary hover:underline">Adopt Me codes</Link> for current free items.
      </p>
    </div>
  );
}
