import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Adopt Me Houses Guide — Best House Builds and Tips",
  description: "Complete guide to houses in Adopt Me. House types, building your own home, themed rooms, and how to use Blueprints efficiently.",
};

export default function HousesPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold text-primary mb-6">Adopt Me Houses Guide</h1>
      <p className="text-secondary mb-4">
        Houses are where you relax, show off your pets, and store your collection. You can buy pre-built homes or build your own from scratch in Build Mode. A well-designed house doesn't just look good — it makes displaying pets for trades easier and keeps everything organized.
      </p>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">Pre-Built House Options</h2>
      <ul className="list-disc pl-6 text-secondary space-y-2 mb-6">
        <li><strong>Starter Home</strong> — free, one room, basic stuff. Fine for your first week but you'll outgrow it fast</li>
        <li><strong>Tiny Home</strong> — under 1,000 Bucks, small but cozy. Decent first upgrade</li>
        <li><strong>Apartment</strong> — multiple rooms, more storage. The sweet spot for most players</li>
        <li><strong>Family Home</strong> — big rooms plus a garden. Great if you've got a large pet collection</li>
        <li><strong>Mansion</strong> — the biggest pre-built option. 10,000+ Bucks, but you get max space</li>
      </ul>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">Build Mode — Start Simple</h2>
      <p className="text-secondary mb-4">
        Build Mode lets you place walls, floors, furniture, and decor from scratch. Grab a pre-built shell and modify it until it works for you. Three rooms you'll actually use: a pet display room (show off your best pets), a storage room (spares and duplicates), and a trading lounge (clear space for negotiations). Save your blueprints — you can share them with friends later.
      </p>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">Room Ideas That Actually Work</h2>
      <ul className="list-disc pl-6 text-secondary space-y-2 mb-6">
        <li><strong>Pet nursery</strong> — beds, feeding stations, and toys in one room. Makes daily care way faster</li>
        <li><strong>Trading lounge</strong> — open floor, seating, good lighting. Makes negotiations smoother</li>
        <li><strong>Rooftop garden</strong> — plants, seating, a view. Solid hangout spot</li>
        <li><strong>Event display room</strong> — show off your rarest event pets from past seasons</li>
      </ul>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">Making Your House Social</h2>
      <p className="text-secondary mb-4">
        A good house doubles as a social space. If you host trades or hangouts, set up a clear entrance area where guests arrive, a visible pet display so visitors can see what you've got without asking, and a private room for serious trades. Good lighting and open layouts make your house feel welcoming — people stick around longer.
      </p>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">Don't Go Broke on Decor</h2>
      <p className="text-secondary mb-4">
        You don't need an expensive house to make it work. Budget builds with free and cheap furniture are totally fine. Spend your Bucks on eggs first, buy premium furniture after your pet collection is solid. If you really like decorating, set aside a separate "decor fund" so you're not choosing between a new egg and a couch.
      </p>

      <p className="text-secondary">
        Fill your house with valuable pets: <Link href="/pets" className="text-primary hover:underline">Pets Guide</Link>. Trade tips: <Link href="/trading" className="text-primary hover:underline">Trading Guide</Link>. Grab <Link href="https://codes.robloxguides.xyz" className="text-primary hover:underline">Adopt Me codes</Link> for free stuff.
      </p>
    </div>
  );
}
