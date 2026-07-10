import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Adopt Me Pets Guide — How to Get and Raise Pets",
  description: "Complete Adopt Me pets guide. Learn how to get pets from eggs, raise them through age-up, and build a collection that grows in value over time.",
};

export default function PetsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold text-primary mb-6">Adopt Me Pets Guide</h1>
      <p className="text-secondary mb-4">
        Pets are the heart of Adopt Me. They come in rarities from Common to Legendary, each with different trade values and visual styles. Building a strong collection means knowing which eggs to buy, how to age up fast, and when to trade versus when to hold.
      </p>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">Getting Pets from Eggs</h2>
      <p className="text-secondary mb-4">
        Eggs are your main source of pets — buy them from the Nursery with Bucks. The pricier the egg, the better your shot at something rare. A Cracked Egg (350 Bucks) usually gives Common to Rare pets. A Royal Egg (1,450 Bucks) has way better odds for Ultra-Rare. Don't bother gambling on cheap eggs one after another. Save up for the best egg you can afford and buy it consistently — that's the fastest route to a solid collection.
      </p>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">The Age-Up Grind</h2>
      <p className="text-secondary mb-4">
        Pets go through six stages: Newborn → Junior → Pre-Teen → Teen → Post-Teen → Full Grown. Each one takes time and interaction — feeding, playing, all that caring stuff. A Full Grown pet trades way higher than a Newborn of the same species, because you're basically selling the buyer a skip on the grind. Save age-up potions from events for the later stages, since those take the longest.
      </p>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">Neon and Mega Neon — Where the Value Is</h2>
      <p className="text-secondary mb-4">
        Fuse four Full Grown pets of the same species and you get a Neon — glows in one color. Fuse four Neons and you get a Mega Neon, the rarest thing in the game. A Mega trades for way more than sixteen individual pets because the fusion grind is brutal. Don't trade a Neon unless the offer is clearly stacked in your favor.
      </p>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">Limited and Event Pets</h2>
      <p className="text-secondary mb-4">
        Event pets only show up during specific seasons. Once they're gone, they're gone. Their value usually climbs after the event wraps, especially if it was a popular release. During an active event, grind that currency hard and grab at least one copy of every limited pet — even if you don't use it, it's a trade asset later.
      </p>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">Stuff That'll Wreck Your Collection</h2>
      <ul className="list-disc pl-6 text-secondary space-y-2 mb-6">
        <li>Chasing only Legendaries — you'll burn through resources before you have anything useful</li>
        <li>Ignoring age-ups — low-tier pets have almost no trade value</li>
        <li>Falling for "free Legendary" DMs — they're always account scams</li>
        <li>Selling event pets too early — their value usually goes up after the event leaves</li>
      </ul>

      <p className="text-secondary">
        Check what your pets are actually worth on our <Link href="/pets-value" className="text-primary hover:underline">Pet Values page</Link>. Need trading advice? Head to <Link href="/trading" className="text-primary hover:underline">Trading Guide</Link>. Grab <Link href="https://codes.robloxguides.xyz" className="text-primary hover:underline">free Adopt Me codes</Link> for extra stuff.
      </p>
    </div>
  );
}
